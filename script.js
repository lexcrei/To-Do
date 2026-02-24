const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskDescription = document.getElementById("taskDescription");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");

// Load tasks from localStorage on page load
loadTasks();

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on Enter key (for title input)
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task title!");
        return;
    }

    const descText = taskDescription.value.trim();

    // Create task object
    const taskObj = {
        id: Date.now(),
        title: taskText,
        description: descText,
        completed: false
    };

    // Create list item
    const li = document.createElement("li");
    li.dataset.id = taskObj.id;

    // Create task content
    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    const titleDiv = document.createElement("div");
    titleDiv.className = "task-title";
    titleDiv.textContent = taskText;

    taskContent.appendChild(titleDiv);

    if (descText) {
        const descDiv = document.createElement("div");
        descDiv.className = "task-description";
        descDiv.textContent = descText;
        taskContent.appendChild(descDiv);
    }

    li.appendChild(taskContent);

    // Mark as complete when text is clicked
    taskContent.addEventListener("click", function (e) {
        e.stopPropagation();
        li.classList.toggle("completed");
        taskObj.completed = !taskObj.completed;
        saveTasks();
        updateCounter();
    });

    // Create task actions
    const actions = document.createElement("div");
    actions.className = "task-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        taskList.removeChild(li);
        saveTasks();
        updateCounter();
    });

    actions.appendChild(deleteBtn);
    li.appendChild(actions);

    taskList.appendChild(li);

    // Clear inputs
    taskInput.value = "";
    taskDescription.value = "";
    taskInput.focus();

    // Save and update counter
    saveTasks();
    updateCounter();
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        const titleDiv = li.querySelector(".task-title");
        const descDiv = li.querySelector(".task-description");
        tasks.push({
            id: li.dataset.id,
            title: titleDiv.textContent,
            description: descDiv ? descDiv.textContent : "",
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");
    if (!savedTasks) return;

    const tasks = JSON.parse(savedTasks);
    tasks.forEach(taskObj => {
        // Create list item
        const li = document.createElement("li");
        li.dataset.id = taskObj.id;

        if (taskObj.completed) {
            li.classList.add("completed");
        }

        // Create task content
        const taskContent = document.createElement("div");
        taskContent.className = "task-content";

        const titleDiv = document.createElement("div");
        titleDiv.className = "task-title";
        titleDiv.textContent = taskObj.title;

        taskContent.appendChild(titleDiv);

        if (taskObj.description) {
            const descDiv = document.createElement("div");
            descDiv.className = "task-description";
            descDiv.textContent = taskObj.description;
            taskContent.appendChild(descDiv);
        }

        li.appendChild(taskContent);

        // Mark as complete when text is clicked
        taskContent.addEventListener("click", function (e) {
            e.stopPropagation();
            li.classList.toggle("completed");
            taskObj.completed = !taskObj.completed;
            saveTasks();
            updateCounter();
        });

        // Create task actions
        const actions = document.createElement("div");
        actions.className = "task-actions";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            taskList.removeChild(li);
            saveTasks();
            updateCounter();
        });

        actions.appendChild(deleteBtn);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    updateCounter();
}

function updateCounter() {
    const total = document.querySelectorAll("li").length;
    const completed = document.querySelectorAll("li.completed").length;
    taskCounter.textContent = `Total: ${total} | Completed: ${completed}`;
}