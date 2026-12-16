document.addEventListener("DOMContentLoaded", () => {
    let addBtn = document.getElementById("addTaskBtn");
    let input = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    let filterAll = document.getElementById("filterAll");
    let filterCompleted = document.getElementById("filterCompleted");
    let filterUncompleted = document.getElementById("filterUncompleted");
    let currentFilter = "all";

    let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

    function saveTasks() {
        localStorage.setItem("myTasks", JSON.stringify(tasks));
    }

    function createTaskElement(task, index) {
        let li = document.createElement("li");

            if (task.completed) {
            li.classList.add("completed");
        }

        let span = document.createElement("span");
        span.textContent = task.text; 
        li.appendChild(span);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "удалить";
        li.appendChild(deleteBtn);

        span.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed; 
            saveTasks(); 
            renderTasks(); 
        });

        
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1); 
            saveTasks();
            renderTasks(); 
        });

        return li;
    }

    
    function renderTasks() {
        taskList.innerHTML = ""; 

        let filteredTasks = tasks;

        if (currentFilter === "completed") {
            filteredTasks = tasks.filter(task => task.completed === true);
        }
        else if (currentFilter === "uncompleted") {
            filteredTasks = tasks.filter(task => task.completed === false);
        }
       
        filteredTasks.forEach((task) => {
            let realIndex = tasks.indexOf(task);
            let li = createTaskElement(task, realIndex);
            taskList.appendChild(li)
        })

    }

    
    function addTask() {
        let text = input.value.trim();

        if (text === "") {
            return;
        }

        
        tasks.push({ text: text, completed: false });
        
        saveTasks();
        renderTasks(); 
        input.value = ""; 
    }


    addBtn.addEventListener("click", addTask);

   function setFilter(filter) {
    currentFilter = filter;

    filterAll.classList.remove("active");
    filterCompleted.classList.remove("active");
    filterUncompleted.classList.remove("active");
    
    if (filter === "all") filterAll.classList.add("active");
    if (filter === "completed") filterCompleted.classList.add("active");
    if (filter === "uncompleted") filterUncompleted.classList.add("active");

    renderTasks(); 
}

filterAll.addEventListener("click", () => setFilter("all"));
filterCompleted.addEventListener("click", () => setFilter("completed"));
filterUncompleted.addEventListener("click", () => setFilter("uncompleted"));

    renderTasks();
});