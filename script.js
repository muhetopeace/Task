// Initial sample tasks
let tasks = [
  { id: 1, name: "Complete assignment", dueDate: "2025-09-28", status: "Pending" },
  { id: 2, name: "Read chapter 5", dueDate: "2025-09-29", status: "Pending" },
  { id: 3, name: "Grocery shopping", dueDate: "2025-09-30", status: "Completed" },
  { id: 4, name: "Team meeting", dueDate: "2025-10-01", status: "Pending" },
  { id: 5, name: "Workout session", dueDate: "2025-10-02", status: "Pending" },
];

// DOM elements
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const taskNameInput = document.getElementById("taskName");
const taskDateInput = document.getElementById("taskDate");
let filter = "all";
let sortAscending = true; // toggle sort order

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  let filtered = tasks.filter(t =>
    filter === "all" ? true : filter === "completed" ? t.status === "Completed" : t.status === "Pending"
  );
  filtered.forEach(task => {
    const div = document.createElement("div");
    div.className = `flex justify-between items-center bg-white shadow p-3 rounded-lg transition duration-500 ease-in-out transform hover:scale-[1.02] ${
      task.status === "Completed" ? "line-through bg-green-100" : ""
    }`;
    div.style.opacity = "0"; // start hidden for fade-in
    setTimeout(() => { div.style.opacity = "1"; }, 50);

    div.innerHTML = `
      <span>${task.name} (Due: ${task.dueDate || "No date"})</span>
      <div class="flex gap-2">
        <button onclick="toggleTask(${task.id})" class="bg-green-500 text-white px-2 py-1 rounded">
          ${task.status === "Completed" ? "Undo" : "Complete"}
        </button>
        <button onclick="editTask(${task.id})" class="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
        <button onclick="deleteTask(${task.id})" class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
      </div>
    `;
    taskList.appendChild(div);
  });
}

// Add task
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = taskNameInput.value.trim();
  const dueDate = taskDateInput.value;

  if (!name) return alert("Task name is required!");

  tasks.push({
    id: Date.now(),
    name,
    dueDate,
    status: "Pending",
  });

  taskNameInput.value = "";
  taskDateInput.value = "";
  saveTasks();
  renderTasks();
});

// Toggle complete
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  task.status = task.status === "Pending" ? "Completed" : "Pending";
  saveTasks();
  renderTasks();
}

// Edit task
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newName = prompt("Edit task name:", task.name);
  const newDate = prompt("Edit due date (YYYY-MM-DD):", task.dueDate);
  if (newName) task.name = newName;
  if (newDate) task.dueDate = newDate;
  saveTasks();
  renderTasks();
}
//Delete task
function deleteTask(id) {
  if (window.confirm("Are you sure you want to delete this task?")) {
    const taskDiv = [...taskList.children].find(div =>
      [...div.querySelectorAll("button")].some(btn =>
        btn.getAttribute("onclick")?.includes(`deleteTask(${id})`)
      )
    );
    if (taskDiv) {
      taskDiv.style.opacity = "0";
      taskDiv.style.transition = "opacity 0.5s";
      setTimeout(() => {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
      }, 500);
    }
  }
}


// Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    renderTasks();
  });
});

// Sort by due date
document.getElementById("sortBtn").addEventListener("click", () => {
  tasks.sort((a, b) => {
    const dateA = a.dueDate ? new Date(a.dueDate) : new Date(8640000000000000);
    const dateB = b.dueDate ? new Date(b.dueDate) : new Date(8640000000000000);
    return sortAscending ? dateA - dateB : dateB - dateA;
  });
  sortAscending = !sortAscending;
  renderTasks();
});

// Persistence with LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
  const data = localStorage.getItem("tasks");
  if (data) tasks = JSON.parse(data);
}
loadTasks();
renderTasks();
