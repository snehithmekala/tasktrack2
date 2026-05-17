let addBtn = document.getElementById("addBtn");

let taskInput = document.getElementById("taskInput");

let timeInput = document.getElementById("timeInput");

let taskList = document.getElementById("taskList");

let progressText = document.getElementById("progressText");

let rewardText = document.getElementById("rewardText");

let totalTasks = 0;
let completedTasks = 0;



addBtn.addEventListener("click", function () {

    let taskValue = taskInput.value;

    let timeValue = timeInput.value;

    if (taskValue === "" || timeValue === "") {
        alert("Please enter task and time");
        return;
    }

    totalTasks++;

    let li = document.createElement("li");



    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";



    let taskText = document.createElement("span");

    taskText.innerText = taskValue + " - " + timeValue;



    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";



    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {
            completedTasks++;
        } else {
            completedTasks--;
        }

        updateProgress();
    });



    deleteBtn.addEventListener("click", function () {

        li.remove();

        totalTasks--;

        if (checkbox.checked) {
            completedTasks--;
        }

        updateProgress();
    });



    li.appendChild(checkbox);

    li.appendChild(taskText);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);



    updateProgress();



    taskInput.value = "";

    timeInput.value = "";
});



function updateProgress() {

    progressText.innerText =
        "Completed: " + completedTasks + "/" + totalTasks;

    if (totalTasks > 0 && completedTasks === totalTasks) {

        rewardText.innerText =
            "🎉 Great Job! Reward Unlocked";

    } else {

        rewardText.innerText =
            "No reward yet 😅";
    }
}