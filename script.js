var date = new Date();
console.log(date);

var currentdate = date.getDate();
var currentday = date.getDay();
var currentMonth = date.getMonth();
var currentYear = date.getFullYear();

console.log(currentdate);
console.log(currentday);
console.log(currentMonth);
console.log(currentYear);

var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

var title = document.getElementById("title");
title.innerHTML = "🌻 " + months[currentMonth] + "🌻"

var habitTitle = document.getElementById("habittitle");

habitTitle.onclick = function() {
    let habitName = prompt("Enter your habit name:", habitTitle.innerHTML);
    
    // If habitName is empty (length is 0), show the default prompt
    if (habitName.length == 0) { 
        habitTitle.innerHTML = "Click to set your habit";
    } else {
        // If it's NOT empty, show the name the user typed
        habitTitle.innerHTML = habitName;
    }
}

var daysinthemonthlist = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var daysinthemonth = daysinthemonthlist[currentMonth];

var daycompleted = 0;
var totaldays = document.getElementById("totaldays");

var tracker = document.getElementById("Tracker");
var totaldaysText = document.getElementById("totaldays");

// Update the counter text (e.g., 0/31)
totaldaysText.innerHTML = "0/" + daysinthemonth;

// Loop to create the exact number of days for the month
for (var i = 1; i <= daysinthemonth; i++) {
    var dayCircle = document.createElement("div");
    dayCircle.classList.add("day");
    dayCircle.innerHTML = i;

    // Highlight the current day
    if (i === currentdate) {
        dayCircle.style.border = "2px solid #000000";
        dayCircle.style.fontWeight = "bold";
    }

    // Add click event to toggle completion
    dayCircle.onclick = function() {
        this.classList.toggle("completed");
        
        // Update the progress counter
        var completedCount = document.querySelectorAll(".day.completed").length;
        totaldaysText.innerHTML = completedCount + "/" + daysinthemonth;

        // Save the state to localStorage
        saveData(); 
    };

    // ATTACH the circle to the tracker (Must be inside the loop)
    tracker.appendChild(dayCircle);
}

// LOAD DATA once after the loop finishes (Must be outside the loop)
loadData();

var resetButton = document.getElementById("resetbutton");
resetButton.onclick = function() {
    var allDays = document.querySelectorAll(".day");
    allDays.forEach(day => day.classList.remove("completed"));
    totaldaysText.innerHTML = "0/" + daysinthemonth;
    saveData();
};


function saveData() {
    let daysState = [];
    document.querySelectorAll(".day").forEach((day) => {
        daysState.push(day.classList.contains("completed"));
    });
    localStorage.setItem("habitData", JSON.stringify(daysState));
}

function loadData() {
    let savedData = JSON.parse(localStorage.getItem("habitData"));
    if (savedData) {
        var allDays = document.querySelectorAll(".day");
        allDays.forEach((day, index) => {
            if (savedData[index]) {
                day.classList.add("completed");
            }
        });
        let completedCount = document.querySelectorAll(".day.completed").length;
        totaldaysText.innerHTML = completedCount + "/" + daysinthemonth;
    }
}