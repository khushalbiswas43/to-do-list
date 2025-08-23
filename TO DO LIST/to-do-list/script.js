function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    const taskValue = taskInput.value.trim();

    if (taskValue) {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            ${taskValue}
            <button onclick="deleteTask(this)">Delete</button>
        `;
        taskList.appendChild(listItem);
        taskInput.value = '';
    } else {
        alert('Please enter a task.');
    }
}

function deleteTask(button) {
    const listItem = button.parentElement;
    listItem.remove();
}