let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;
let currentFilter = "all";

/* ===== User Name ===== */
function saveName() {
  const name = document.getElementById("nameInput").value.trim();
  if (!name) return alert("Name cannot be empty");

  localStorage.setItem("username", name);
  document.getElementById("welcomeModal").classList.remove("active");
  document.getElementById("username").innerText = name;
}

window.onload = () => {
  const name = localStorage.getItem("username");
  if (name) {
    document.getElementById("welcomeModal").classList.remove("active");
    document.getElementById("username").innerText = name;
  }
  renderTasks();
};

/* ===== Task Modal ===== */
function openTaskModal(index = null) {
  editIndex = index;
  document.getElementById("taskModal").classList.add("active");

  if (index !== null) {
    document.getElementById("modalTitle").innerText = "Edit Task";
    document.getElementById("taskName").value = tasks[index].name;
    document.getElementById("taskDate").value = tasks[index].date;
  } else {
    document.getElementById("modalTitle").innerText = "Add Task";
    document.getElementById("taskName").value = "";
    document.getElementById("taskDate").value = "";
  }
}

function closeTaskModal() {
  document.getElementById("taskModal").classList.remove("active");
}

/* ===== Save Task ===== */
function saveTask() {
  const name = taskName.value.trim();
  const date = taskDate.value;

  if (!name || !date) return alert("All fields must be filled");

  if (editIndex !== null) {
    tasks[editIndex].name = name;
    tasks[editIndex].date = date;
  } else {
    tasks.push({ name, date, done: false });
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  closeTaskModal();
  renderTasks();
}

function getTaskStatus(task) {
  const today = new Date().setHours(0,0,0,0);
  const taskDate = new Date(task.date).setHours(0,0,0,0);

  if (task.done) return "done";
  if (taskDate < today) return "overdue";
  return "pending";
}

/* ===== Render ===== */
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const search = searchInput.value.toLowerCase();
  const today = new Date().toISOString().split("T")[0];

  tasks.forEach((task, i) => {
    if (!task.name.toLowerCase().includes(search)) return;

    if (currentFilter === "done" && !task.done) return;
    if (currentFilter === "pending" && task.done) return;
    if (currentFilter !== "all" && getTaskStatus(task) !== currentFilter) return;
    const status = getTaskStatus(task);
    list.innerHTML += `
      <tr>
        <td>${task.name}</td>
        <td>${task.date}</td>
        <td class="status ${status}">
            ${status.charAt(0).toUpperCase() + status.slice(1)}
        </td>
        <td>
          <button onclick="toggleDone(${i})">✔</button>
          <button onclick="openTaskModal(${i})">✏</button>
          <button onclick="deleteTask(${i})">🗑</button>
        </td>
      </tr>
    `;
  });
}

/* ===== Actions ===== */
function toggleDone(i) {
  tasks[i].done = !tasks[i].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(i) {
  if (confirm("Delete this task?")) {
    tasks.splice(i, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  }
}

function setFilter(f) {
  currentFilter = f;
  renderTasks();
}

/* ===== Setting (Theme) ===== */
function showSetting() {
  document.body.classList.toggle("dark");
}
