/*
 * The file is responsible for working with the file system.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_TASKS_FILE = path.join(__dirname, '..', 'data', 'tasks.json');
const TASKS_FILE = path.resolve( process.env.TASK_FILE || DEFAULT_TASKS_FILE);

export async function readTasks() {
    try {
        const data = await fs.readFile(TASKS_FILE, 'utf8');
        const tasks = JSON.parse(data);
        if (!Array.isArray(tasks)) {
            throw new Error('Tasks must be an array.');
        }
        return tasks;
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeTasks([]);
            return [];
        }
        if (error instanceof SyntaxError) {
            throw new Error('Invalid JSON');
        }
        throw error;
    }
}

export async function writeTasks(tasks) {
    const data = JSON.stringify(tasks, null, 2);
    const directory = path.dirname(TASKS_FILE);
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(TASKS_FILE, data, 'utf8');
}