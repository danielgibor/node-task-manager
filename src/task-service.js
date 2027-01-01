/*
 * The file is responsible for the logic of the tasks.
*/

import { getAllTasks, saveAllTasks } from "./task-repository.js";

export async function addTask(title) {
    if (!title || !title.trim()){
        throw new Error('Title Required');
    }
    const tasks = await getAllTasks();
    const maxId = Math.max(0, ...tasks.map(task => task.id));
    const newTask = {
        id: maxId + 1,
        title,
        completed: false
    };
    tasks.push(newTask);
    await saveAllTasks(tasks);
}

export async function listTasks() {
    const tasks = await getAllTasks();
    if (tasks.length===0){
        console.log('No tasks to show');
        return;
    }
    tasks.forEach((task) => {
        const status = task.completed ? '[X]' : '[]';
        console.log(`${task.id}. ${status} ${task.title}`);
    });
}

