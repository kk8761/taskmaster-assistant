const express = require('express');
const fs = require('fs').promises;
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Middleware to read tasks from file
async function getTasks() {
    try {
        const data = await fs.readFile('data/tasks.json', 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error('Failed to read tasks');
    }
}

// Middleware to write tasks to file
async function saveTasks(tasks) {
    try {
        await fs.writeFile('data/tasks.json', JSON.stringify(tasks, null, 2));
    } catch (error) {
        throw new Error('Failed to save tasks');
    }
}

// Get all tasks
app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await getTasks();
        res.status(200).json({ success: true, data: tasks });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create a new task
app.post('/api/tasks', async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || !description) {
            return res.status(400).json({ success: false, error: 'Title and description are required' });
        }

        const tasks = await getTasks();
        const newTask = {
            id: Date.now().toString(),
            title,
            description,
            completed: false
        };
        tasks.push(newTask);

        await saveTasks(tasks);
        res.status(201).json({ success: true, data: newTask });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.use(express.static('public'));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});