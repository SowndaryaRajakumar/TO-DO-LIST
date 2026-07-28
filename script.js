const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const highBtn = document.getElementById("highBtn");
const mediumBtn = document.getElementById("mediumBtn");
const lowBtn = document.getElementById("lowBtn");

let tasks = [];


// Add a new task
addTaskBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();
    const priority = priorityInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        priority: priority,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks(tasks);
});


// Display tasks
function displayTasks(taskArray) {

    taskList.innerHTML = "";

    taskArray.forEach(function (task) {

        const li = document.createElement("li");

        li.classList.add("task-item");
        li.classList.add(task.priority.toLowerCase());

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span onclick="completeTask(${task.id})">
                ${task.text} - ${task.priority}
            </span>

            <button onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}


// Mark task as completed
function completeTask(id) {

    tasks = tasks.map(function (task) {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    displayTasks(tasks);
}


// Delete task
function deleteTask(id) {

    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    displayTasks(tasks);
}


// Show all tasks
allBtn.addEventListener("click", function () {
    displayTasks(tasks);
});


// Show high-priority tasks
highBtn.addEventListener("click", function () {

    const highTasks = tasks.filter(function (task) {
        return task.priority === "High";
    });

    displayTasks(highTasks);
});


// Show medium-priority tasks
mediumBtn.addEventListener("click", function () {

    const mediumTasks = tasks.filter(function (task) {
        return task.priority === "Medium";
    });

    displayTasks(mediumTasks);
});


// Show low-priority tasks
lowBtn.addEventListener("click", function () {

    const lowTasks = tasks.filter(function (task) {
        return task.priority === "Low";
    });

    displayTasks(lowTasks);
});