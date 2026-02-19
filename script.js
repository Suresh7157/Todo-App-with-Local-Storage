let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const themeToggle = document.getElementById("themeToggle");
const filterButtons = document.querySelectorAll(".filters button");
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDate");

/* ========================= */
/* EVENT LISTENERS */
/* ========================= */

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
});

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

themeToggle.addEventListener("click", toggleTheme);

/* ========================= */
/* CORE FUNCTIONS */
/* ========================= */

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks
        .filter(task => {
            if (currentFilter === "completed") return task.completed;
            if (currentFilter === "pending") return !task.completed;
            return true;
        })
        .forEach((task, index) => {
            const li = document.createElement("li");
            if (task.completed) li.classList.add("completed");

            li.innerHTML = `
                <span>${task.text} (${task.date || "No date"})</span>
                <div>
                    <button onclick="toggleTask(${index})">✔</button>
                    <button onclick="editTask(${index})">✏</button>
                    <button onclick="deleteTask(${index})">✖</button>
                </div>
            `;

            taskList.appendChild(li);
        });

    saveTasks();
}

function addTask() {
    const text = taskInput.value.trim();
    const date = dueDateInput.value;

    if (!text) return;

    tasks.push({ text, date, completed: false });

    taskInput.value = "";
    dueDateInput.value = "";

    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        renderTasks();
    }
}

/* ========================= */
/* THEME */
/* ========================= */

function toggleTheme() {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("theme", isLight);
    themeToggle.textContent = isLight ? "🌙" : "☀";
}

function initTheme() {
    const saved = localStorage.getItem("theme") === "true";
    if (saved) {
        document.body.classList.add("light");
        themeToggle.textContent = "🌙";
    }
}

/* ========================= */
/* PARTICLES */
/* ========================= */

const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

let particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4
}));

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

initTheme();
renderTasks();
animate();
