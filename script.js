// Load saved tasks
var tasks = load();

var list = document.getElementById("list");
var form = document.getElementById("form");
var input = document.getElementById("text");
var count = document.getElementById("count");

// Load tasks from LocalStorage
function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (e) {
        return [];
    }
}

// Save tasks
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    tasks.forEach(function(task) {

        var li = document.createElement("li");

        li.className = task.done ? "done" : "";

        var label = document.createElement("span");
        label.textContent = task.text;

        label.addEventListener("click", function() {
            task.done = !task.done;
            save();
            render();
        });

        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", function() {
            tasks = tasks.filter(function(t) {
                return t.id !== task.id;
            });

            save();
            render();
        });

        li.appendChild(label);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    var remaining = tasks.filter(function(t) {
        return !t.done;
    }).length;

    count.textContent = remaining + " tasks remaining";
}

// Add new task
form.addEventListener("submit", function(e) {

    e.preventDefault();

    var text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Initial display
render();