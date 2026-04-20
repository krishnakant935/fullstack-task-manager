async function loadTasks() {
    let res = await fetch('/tasks');
    let data = await res.json();

    let list = document.getElementById('taskList');
    list.innerHTML = '';

    data.forEach((task, index) => {
        let li = document.createElement('li');
        li.innerHTML = `${task} <button onclick="deleteTask(${index})">X</button>`;
        list.appendChild(li);
    });
}

async function addTask() {
    let task = document.getElementById('taskInput').value;

    if (task.trim() === '') {
        alert("Enter a task");
        return;
    }

    await fetch('/tasks', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({task})
    });

    document.getElementById('taskInput').value = '';
    loadTasks();
}

async function deleteTask(id) {
    await fetch('/tasks/' + id, {method: 'DELETE'});
    loadTasks();
}

loadTasks();