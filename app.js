console.log('Hello World!');

const name = "Whitney";
let hasDownloadedResume = false;

document.getElementById("downloadResume").addEventListener("click", function() {

    if(!hasDownloadedResume){
        alert("Your resume is downloaded successfully!");  
        hasDownloadedResume = true;
    }
    
});

function showGreeting(name) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

document.getElementById("greeting").textContent = showGreeting(name);

function daysUntilDeadline(deadline) {
    const today = new Date();
    const dueDate = new Date(deadline);

    const difference = dueDate - today;

    const daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

    return daysLeft;
}

const daysLeft = daysUntilDeadline("03-10-2026");
document.getElementById("projectDeadline").textContent = "Project deadline is in " + daysLeft + " days.";

console.log("Days remaining:", daysLeft);