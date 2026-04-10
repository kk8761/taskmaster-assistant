document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const tasksList = document.getElementById('tasks-list');

    // Fetch tasks on page load
    async function fetchTasks() {
        try {
            const response = await fetch('/api/tasks');
            if (!response.ok) {
                throw new Error('Failed to fetch tasks');
            }
            const tasks = await response.json();
            renderTasks(tasks);
        } catch (error) {
            showNotification(error.message, 'error');
        }
    }

    // Render tasks
    function renderTasks(tasks) {
        tasksList.innerHTML = '';
        if (tasks.length === 0) {
            tasksList.innerHTML = '<p class="empty-state">No tasks found</p>';
        } else {
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = 'task';
                li.innerHTML = `
                    <span>${task.text}</span>
                    <button class="delete-btn" data-id="${task.id}">Delete</button>
                `;
                tasksList.appendChild(li);
            });
        }
    }

    // Add new task
    taskForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (!text) {
            showNotification('Task cannot be empty', 'error');
            return;
        }
        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ text })
            });
            if (!response.ok) {
                throw new Error('Failed to create task');
            }
            const task = await response.json();
            renderTasks([task, ...tasks]);
            taskInput.value = '';
        } catch (error) {
            showNotification(error.message, 'error');
        }
    });

    // Delete task
    tasksList.addEventListener('click', async (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const id = e.target.getAttribute('data-id');
            try {
                await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
                renderTasks(await getTasks());
            } catch (error) {
                showNotification(error.message, 'error');
            }
        }
    });

    // Show notification
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Fetch tasks on page load
    fetchTasks();
});
```