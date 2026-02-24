class Task {
    constructor(id, name, description, assignedTo, dueDate, status) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.assignedTo = assignedTo;
        this.dueDate = dueDate;
        this.status = status;
    }
}

class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentId = 0;
    }

    addTask(name, description, assignedTo, dueDate, status) {
        const task = new Task(
            ++this.currentId,
            name,
            description,
            assignedTo,
            dueDate,
            status
        );
        this.tasks.push(task);
        this.save();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.save();
    }

    updateTask(id, updatedTask) {
        const index = this.tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            this.tasks[index] = updatedTask;
            this.save();
        }
    }

    assignTo(id, assignedTo) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.assignedTo = assignedTo;
            this.save();
        }
    }

    save() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }

    load() {
        const data = JSON.parse(localStorage.getItem("tasks"));
        if (data) {
            this.tasks = data;
            this.currentId = data.length > 0 ? data[data.length - 1].id : 0;
        }
    }
}

const taskManager = new TaskManager();
taskManager.load();

const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");
const saveBtn = document.getElementById("saveBtn");

function renderTasks() {
    taskList.innerHTML = "";
    taskManager.tasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "task-card";

        card.innerHTML = `
            <h3>${task.name}</h3>
            <p>${task.description}</p>
            <p>Assigned: ${task.assignedTo}</p>
            <p>Due: ${task.dueDate}</p>
            <p>Status: ${task.status}</p>
            <button onclick="editTask(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(card);
    });
}

function validate(name, description, assignedTo, dueDate, status) {
    if (!name || !description || !assignedTo || !dueDate || !status) {
        error.innerText = "All fields are required!";
        return false;
    }
    error.innerText = "";
    return true;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("taskId").value;
    const name = document.getElementById("name").value;
    const description = document.getElementById("description").value;
    const assignedTo = document.getElementById("assignedTo").value;
    const dueDate = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (!validate(name, description, assignedTo, dueDate, status)) return;

    if (saveBtn.innerText === "Save") {
        taskManager.addTask(name, description, assignedTo, dueDate, status);
    } else {
        const updatedTask = new Task(parseInt(id), name, description, assignedTo, dueDate, status);
        taskManager.updateTask(parseInt(id), updatedTask);
        saveBtn.innerText = "Save";
    }

    form.reset();
    document.getElementById("taskId").value = "";
    renderTasks();
});

function deleteTask(id) {
    taskManager.deleteTask(id);
    renderTasks();
}

function editTask(id) {
    const task = taskManager.tasks.find(t => t.id === id);

    document.getElementById("taskId").value = task.id;
    document.getElementById("name").value = task.name;
    document.getElementById("description").value = task.description;
    document.getElementById("assignedTo").value = task.assignedTo;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("status").value = task.status;

    saveBtn.innerText = "Update";
}

renderTasks();