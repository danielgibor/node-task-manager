# Node Task Manager

## Description

Node Task Manager is a command-line application built with Node.js.

It allows users to create, list, complete, delete, and search tasks,
as well as clear all tasks.

Tasks are stored locally in a JSON file. The storage location can be
configured using an environment variable.

## Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies:

```bash
npm install
```

## Usage

### Add a task

```bash
npm start -- add "Learn Node"
```

### List tasks

```bash
npm start -- list
```

### Complete a task

```bash
npm start -- complete 1
```

### Delete a task

```bash
npm start -- delete 1
```

### Search tasks

Search for tasks by title. The search is case-insensitive.

```bash
npm start -- search node
```

### Clear all tasks

Remove all tasks from the task list.

```bash
npm start -- clear
```

## Configuration

By default, tasks are stored in:

```text
data/tasks.json
```

You can change the storage location using the `TASK_FILE`
environment variable.

## Architecture

The application follows a layered architecture:

- `src/index.js`: Handles command-line input, output, and errors.
- `src/task-service.js`: Contains task business logic.
- `src/task-repository.js`: Provides task persistence operations.
- `src/file-store.js`: Handles filesystem operations and JSON storage.
- `data/tasks.json`: Stores the task collection.

## Node.js Concepts Used

- ES Modules
- Async/Await
- Promises
- File System API
- JSON serialization
- Command-line arguments
- Environment variables
- Error handling
- Path management
- Module URLs
- Array methods

## What I Learned

One of the challenges I faced during this project was
understanding software architecture and the separation of
responsibilities between different modules.


At first, I struggled to understand why I needed a repository
layer when I already had functions that could read and write
JSON files. I thought I was unnecessarily repeating code.


As I progressed, I learned that each layer has a different
responsibility. The file-store handles filesystem operations,
the repository manages access to task data.


Another challenge was understanding file paths in Node.js.
Initially, I didn't fully understand the difference between
relative paths, absolute paths, and the current working
directory.