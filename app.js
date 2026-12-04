// 1. Grab the HTML elements using their IDs
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

const STORAGE_KEY = "studyPlannerTasks";

// 2. Save current tasks from the screen into localStorage
function saveTasks() {
    const tasks = [];

    taskList.querySelectorAll("li").forEach(function (li) {
        const span = li.querySelector("span");
        const checkbox = li.querySelector("input[type='checkbox']");

        tasks.push({
            text: span.textContent,
            completed: checkbox.checked
        });
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// 3. Create and append a single <li> element (reusable for new and saved tasks)
function createTaskItem(text, isCompleted) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isCompleted;

    const taskText = document.createElement("span");
    taskText.textContent = text;
    if (isCompleted) {
        taskText.style.textDecoration = "line-through";
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            taskText.style.textDecoration = "line-through";
        } else {
            taskText.style.textDecoration = "none";
        }
        saveTasks();
    });

    deleteBtn.addEventListener("click", function () {
        li.remove();
        saveTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(taskText);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// 4. Load saved tasks when the page opens
function loadTasks() {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    saved.forEach(function (task) {
        createTaskItem(task.text, task.completed);
    });
}

// 5. Add a new task when the user clicks Add
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    createTaskItem(text, false);
    saveTasks();

    taskInput.value = "";
    taskInput.focus();
}

// 6. Attach button listener and load saved tasks on startup
addBtn.addEventListener("click", addTask);
loadTasks();
