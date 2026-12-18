var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");
var emptyMsg = document.getElementById("emptyMsg");
var countSpan = document.getElementById("count");
var currentFilter = "all";

taskInput.addEventListener("keypress", function(e) {
    if (e.key == "Enter") {
        addTask();
    }
});

function addTask() {
    var text = taskInput.value.trim();
    if (text == "") {
        return;
    }

    var li = document.createElement("li");

    var rightDiv = document.createElement("div");
    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.style.marginLeft = "10px";

    var span = document.createElement("span");
    span.textContent = text;

    checkbox.onchange = function() {
        li.classList.toggle("done");
        updateUI();
    };

    rightDiv.appendChild(checkbox);
    rightDiv.appendChild(span);

    var delBtn = document.createElement("button");
    delBtn.textContent = "حذف";
    delBtn.className = "del-btn";
    delBtn.onclick = function() {
        li.remove();
        updateUI();
    };

    li.appendChild(rightDiv);
    li.appendChild(delBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    updateUI();
}

function filterTasks(type, btn) {
    currentFilter = type;
    var btns = document.querySelectorAll(".filter");
    for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
    }
    btn.classList.add("active");
    updateUI();
}

function clearDone() {
    var doneItems = document.querySelectorAll("#taskList li.done");
    for (var i = 0; i < doneItems.length; i++) {
        doneItems[i].remove();
    }
    updateUI();
}

function updateUI() {
    var items = document.querySelectorAll("#taskList li");
    var remaining = 0;
    var visibleCount = 0;

    for (var i = 0; i < items.length; i++) {
        var isDone = items[i].classList.contains("done");
        if (!isDone) {
            remaining++;
        }

        if (currentFilter == "all") {
            items[i].style.display = "flex";
            visibleCount++;
        } else if (currentFilter == "active") {
            items[i].style.display = isDone ? "none" : "flex";
            if (!isDone) visibleCount++;
        } else if (currentFilter == "done") {
            items[i].style.display = isDone ? "flex" : "none";
            if (isDone) visibleCount++;
        }
    }

    countSpan.textContent = remaining;
    emptyMsg.style.display = (visibleCount == 0) ? "block" : "none";
}