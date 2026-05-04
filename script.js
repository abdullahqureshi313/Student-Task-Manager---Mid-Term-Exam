let tasks = [];

const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("tasks");
const filterSubject = document.getElementById("filter-subject");
const sortDateBtn = document.getElementById("sort-date");
const fetchApiBtn = document.getElementById("fetch-api");
const apiData = document.getElementById("api-data");

// Display tasks function
const displayTasks = (taskArray) => {
    taskList.innerHTML = "";

    taskArray.forEach(({ taskName, subject, dueDate }) => {
        const taskElement = document.createElement("li");

        taskElement.innerHTML = `
            <strong>${taskName}</strong><br>
            Subject: ${subject}<br>
            Due Date: ${dueDate}
        `;

        taskList.appendChild(taskElement);
    });
};

// Form submission
taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const taskName = document.getElementById("task-name").value;
    const subject = document.getElementById("subject").value;
    const dueDate = document.getElementById("due-date").value;

    const task = {
        taskName,
        subject,
        dueDate
    };

    tasks.push(task);
    displayTasks(tasks);

    taskForm.reset();
});

// Fetch API data
fetchApiBtn.addEventListener("click", () => {
    apiData.innerHTML = "<p>Loading data...</p>";

    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
        .then(response => response.json())
        .then(data => {
            apiData.innerHTML = "";

            const taskNames = [
                "Math Assignment",
                "Science Lab Report",
                "English Essay",
                "Web Development Project",
                "Database Quiz Preparation"
            ];

            const subjects = [
                "Math",
                "Science",
                "English",
                "Web Development",
                "Database"
            ];

            data.forEach((item, index) => {
                const div = document.createElement("div");
                div.className = "api-card";

                div.innerHTML = `
                    <h3>${taskNames[index]}</h3>
                    <p><strong>Subject:</strong> ${subjects[index]}</p>
                    <p><strong>Due Date:</strong> 2026-04-${27 + index}</p>
                    <p><strong>Status:</strong> ${item.completed ? "Completed" : "Pending"}</p>
                `;

                apiData.appendChild(div);
            });
        })
        .catch(error => {
            apiData.innerHTML = "<p>API data fetch nahi ho saka.</p>";
            console.log("Error:", error);
        });
});

// Filter tasks
filterSubject.addEventListener("change", () => {
    const selectedSubject = filterSubject.value;

    if (selectedSubject === "All") {
        displayTasks(tasks);
    } else {
        const filteredTasks = tasks.filter(task => task.subject === selectedSubject);
        displayTasks(filteredTasks);
    }
});

// Sort tasks
sortDateBtn.addEventListener("click", () => {
    const sortedTasks = [...tasks].sort((a, b) => {
        return new Date(a.dueDate) - new Date(b.dueDate);
    });

    displayTasks(sortedTasks);
});