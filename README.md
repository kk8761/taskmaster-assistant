# TaskMaster: Your Personal Productivity Assistant 📅💼

[![Node.js](https://img.shields.io/badge/node.js-%3E%3D14.0.0-blue.svg)] [![License](https://img.shields.io/badge/license-MIT-green.svg)] [![GitHub stars](https://img.shields.io/github/stars/username/taskmaster?style=social)] [![GitHub forks](https://img.shields.io/github/forks/username/taskmaster?style=social)]

## Screenshot Alt Text

- **Home Page**: A clean and minimalist interface with a header, main section for tasks, and footer.
- **Task List**: Displays all tasks in cards with options to edit and delete.

## Features

- **Task Management**: Create, read, update, and delete tasks.
- **Responsive Design**: Works seamlessly on desktop and mobile devices.
- **Dark Theme**: Enhances visibility in low-light environments.
- **User Feedback**: Toast notifications for successful operations and errors.

## Quick Start

1. Clone the repository:
   ```sh
   git clone https://github.com/username/taskmaster.git
   cd taskmaster
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Start the server:
   ```sh
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`.

## API Docs

### GET /api/tasks

**Purpose**: Retrieve all tasks.

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Task Title",
      "description": "Task description",
      "completed": false,
      "createdAt": "2023-04-01T00:00:00Z"
    }
  ]
}
```

### POST /api/tasks

**Purpose**: Create a new task.

**Request Body**:
```json
{
  "title": "New Task",
  "description": "Description of the new task",
  "completed": false
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "2",
    "title": "New Task",
    "description": "Description of the new task",
    "completed": false,
    "createdAt": "2023-04-01T00:00:00Z"
  }
}
```

## Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: HTML, CSS, JavaScript
- **Storage**: JSON file
- **Database**: In-memory (JSON file)
- **CORS**: Enabled for cross-origin requests
- **Error Handling**: Graceful error handling with try/catch blocks

## MIT License

Copyright © 2023 Your Name. All rights reserved.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.