// script.js
// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array called tasks.
// TODO: Call the render function to update the table with the new tasks.

// Section 2: App State Variables
let tasks = [];

// Section 3: Cached Element References
const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

// Section 4: Functions and Event Listeners
// Function to handle form submissions
function handleSubmission(event) {
    event.preventDefault();
    // Get form input values
    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDeadline = document.getElementById('taskDeadline').value;
    // Validate input fields
    if (!taskName || !taskDeadline) {
        alert('Task name and deadline are required!');
        return;
    }
    // Update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });
    taskForm.reset(); // Clear the form
    render();
}

// Function to render tasks in the table
function render() {
    taskTable.innerHTML = `
        <thead>
            <tr>
                <th>Task Name</th>
                <th>Description</th>
                <th>Deadline</th>
                <th>Complete</th>
                <th>Remove</th>
            </tr>
        </thead>
        <tbody>
            ${tasks.map(task => `
                <tr>
                    <td>${task.name}</td>
                    <td>${task.description}</td>
                    <td>${task.deadline}</td>
                    <td><button onclick="markTaskComplete(this)">Complete</button></td>
                    <td><button onclick="removeTask(this)">Remove</button></td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

// Function to mark a task as complete
function markTaskComplete(button) {
    const row = button.parentElement.parentElement;
    row.style.textDecoration = 'line-through';
    button.disabled = true;
}

// Function to remove a task
function removeTask(button) {
    const rowIndex = button.parentElement.parentElement.rowIndex - 1; // Adjust for header row
    tasks.splice(rowIndex, 1);
    render();
}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Call the render function
}

// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

// Call the init function to set up the initial state of the app
init();