/*
 * The file is responsible for saving and loading the task collection.
 */

import { readTasks, writeTasks } from './file-store.js';

export async function getAllTasks() {
    return await readTasks();
}

export async function saveAllTasks(tasks) {
    await writeTasks(tasks);    
}