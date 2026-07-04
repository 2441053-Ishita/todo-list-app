const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filters = document.querySelectorAll(".filter");
const taskCounter = document.getElementById("taskCounter");
const clearCompleted = document.getElementById("clearCompleted");
const themeBtn = document.getElementById("themeBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ---------- Save ----------
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------- Counter ----------
function updateCounter() {
    const remaining = tasks.filter(task => !task.completed).length;
    taskCounter.textContent = `${remaining} Task${remaining !== 1 ? "s" : ""} Left`;
}

// ---------- Render ----------
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <li style="justify-content:center;">
                No Tasks Found
            </li>
        `;

        updateCounter();
        return;
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        li.innerHTML = `

            <span class="task-text ${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">

                <button class="complete">
                    ${task.completed ? "↩" : "✔"}
                </button>

                <button class="edit">
                    ✏
                </button>

                <button class="delete">
                    🗑
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    updateCounter();

}

// ---------- Add ----------
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({

        id: Date.now(),

        text,

        completed: false

    });

    taskInput.value = "";

    saveTasks();

    renderTasks();

}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }

});

// ---------- Event Delegation ----------
taskList.addEventListener("click", function (e) {

    const li = e.target.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);

    const task = tasks.find(t => t.id === id);

    if (!task) return;

    // Complete
    if (e.target.classList.contains("complete")) {

        task.completed = !task.completed;

    }

    // Delete
    else if (e.target.classList.contains("delete")) {

        if (confirm("Delete this task?")) {

            tasks = tasks.filter(t => t.id !== id);

        }

    }

    // Edit
    else if (e.target.classList.contains("edit")) {

        const newText = prompt("Edit Task", task.text);

        if (newText !== null && newText.trim() !== "") {

            task.text = newText.trim();

        }

    }

    saveTasks();

    renderTasks();

});

// ---------- Filters ----------
filters.forEach(button => {

    button.addEventListener("click", () => {

        document
            .querySelector(".filter.active")
            .classList.remove("active");

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// ---------- Clear Completed ----------
clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    renderTasks();

});

// ---------- Dark Mode ----------
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀ Light Mode";

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀ Light Mode";

        localStorage.setItem("theme", "dark");

    } else {

        themeBtn.textContent = "🌙 Dark Mode";

        localStorage.setItem("theme", "light");

    }

});

// ---------- Initial Render ----------
renderTasks();