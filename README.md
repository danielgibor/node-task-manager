# Node Task Manager

## Description

Node Task Manager is a command-line application built with Node.js.

It allows users to create, list, complete, and delete tasks.

Tasks are stored locally in a JSON file.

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

## Architecture

- `src/index.js`: Handles command-line input and output.

- `src/task-service.js`: Contains task business logic.

- `src/task-repository.js`: Provides task persistence operations.

- `src/file-store.js`: Handles reading and writing JSON files.

## Node.js Concepts Used

- ES Modules
- Async/Await
- Promises
- File System API
- JSON serialization
- Command-line arguments
- Error handling
- Path management


## What I Learned

One of the biggest challenges I faced during this project was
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

I learned how import.meta.url, fileURLToPath(), path.dirname(),
and path.join() work together to create reliable file paths.

I also learned that calculating a directory path is different
from actually creating a directory using fs.mkdir().