const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const dateDisplay = document.getElementById("date-display");

// Set current date
dateDisplay.textContent = new Date().toLocaleDateString('en-us', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' });

const createTask = () => {
    const taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    // Create Task Container
    const taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", () => {
        taskItem.classList.toggle("completed", checkbox.checked);
    });

    // Text
    const text = document.createElement("p");
    text.textContent = taskValue;

    // Remove Button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Delete";
    removeBtn.classList.add("remove-btn");
    removeBtn.addEventListener("click", () => {
        taskItem.style.opacity = "0";
        setTimeout(() => taskItem.remove(), 200);
    });

    // Append elements
    taskItem.appendChild(checkbox);
    taskItem.appendChild(text);
    taskItem.appendChild(removeBtn);
    
    // Add to list
    taskList.appendChild(taskItem);

    // Clear input
    taskInput.value = "";
    taskInput.focus();
};

addBtn.addEventListener("click", createTask);

taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") createTask();
});