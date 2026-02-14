const {createClient} = supabase

let supabase_url = 'https://tpitlwoyyaqhqgvwsdap.supabase.co'
let supabase_key = 'sb_publishable_DIBC7QPJx8IaT5wfuVA91w_IOkdyrea'

const supabaseClient = createClient(supabase_url, supabase_key)
let tasks = [];
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");


function renderTasks(tasksArray) {
    taskList.innerHTML = "";
    console.log(tasksArray);
    tasksArray.forEach((task, index) => { 
        
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";
    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    
    const span = document.createElement("span");
    span.textContent = task.data;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);
    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteTask(task.id);
    
    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);
    
    taskList.appendChild(li);
    
    checkbox.addEventListener("change", async () => {
    await supabaseClient
        .from('todo')
        .update({ completed: checkbox.checked })
        .eq('id', task.id);

    loadTasks();
});
})
}

async function addTask() {
    if (taskInput.value.trim() === "") return;

    const task ={
    data: taskInput.value,
    completed: false
};

const { error } = await supabaseClient
.from('todo')
.insert(task);

console.log(error ," error");
  
taskInput.value = "";
loadTasks()
}

async function loadTasks(){
    let { data, error } = await supabaseClient
    .from('todo')
    .select()
    tasks = data || []
    console.log(tasks);
    
        renderTasks(tasks)
        console.log(tasks);
}
loadTasks(); 
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});


async function deleteTask(id) {
    const response = await supabaseClient
  .from('todo')
  .delete()
  .eq('id', id)
  loadTasks()
}
