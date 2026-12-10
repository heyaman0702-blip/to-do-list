const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");
const clearDone = document.getElementById("clearDone");
const filterBtns = document.querySelectorAll(".filter");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch (e) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (e) { /* storage band ho to bhi app chalega */ }
}

function addTask() {
  const text = input.value.trim();
  if (!text) { input.focus(); return; }
  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function render() {
  list.innerHTML = "";

  const visible = tasks.filter(t =>
    currentFilter === "all" ? true :
    currentFilter === "done" ? t.done : !t.done
  );

  if (visible.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = tasks.length === 0
      ? "Abhi koi kaam nahi hai. Upar naya kaam likho."
      : "Is filter mein koi kaam nahi.";
    list.appendChild(li);
  }

  visible.forEach(t => {
    const li = document.createElement("li");
    li.className = "task" + (t.done ? " done" : "");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.setAttribute("aria-label", "Kaam ho gaya");
    cb.addEventListener("change", () => toggleTask(t.id));

    const span = document.createElement("span");
    span.textContent = t.text;

    const del = document.createElement("button");
    del.className = "del";
    del.innerHTML = "&times;";
    del.setAttribute("aria-label", "Kaam hatao");
    del.addEventListener("click", () => deleteTask(t.id));

    li.append(cb, span, del);
    list.appendChild(li);
  });

  const left = tasks.filter(t => !t.done).length;
  counter.textContent = left + " kaam baaki hain";
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", e => { if (e.key === "Enter") addTask(); });

clearDone.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.toggle("active", b === btn));
    render();
  });
});

render();
