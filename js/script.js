// Ambil elemen DOM
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filterInput = document.getElementById("filter-input");

// Event Listener
todoForm.addEventListener("submit", addTask);
todoList.addEventListener("click", deleteTask);
filterInput.addEventListener("input", filterTasks);

// Add Task
function addTask(e) {
  e.preventDefault();

  const task = todoInput.value.trim();
  const date = dateInput.value;

  // Validasi
  if (task === "" || date === "") {
    alert("Please enter both task and date!");
    return;
  }

  // Buat elemen <li>
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerHTML = `<strong>${task}</strong><small>Due: ${date}</small>`;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  // Reset form
  todoInput.value = "";
  dateInput.value = "";
}

// Delete Task
function deleteTask(e) {
  if (e.target.classList.contains("delete-btn")) {
    if (confirm("Are you sure to delete this task?")) {
      e.target.parentElement.remove();
    }
  }
}

// Filter Task
function filterTasks(e) {
  const text = e.target.value.toLowerCase();
  document.querySelectorAll("#todo-list li").forEach(function (task) {
    const item = task.textContent.toLowerCase();
    if (item.indexOf(text) != -1) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}
