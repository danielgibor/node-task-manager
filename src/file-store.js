/*
 * The file is responsible for working with the file system.
 */
import fs from 'node:fs/promises'

export async function readTasks() {
    try {
        const data = await fs.readFile('data/tasks.json', 'utf8');
        const tasks = JSON.parse(data);
        if (!Array.isArray(tasks)){
            throw new Error('Tasks must be an array.');
        }
        return tasks;
    } catch (error){
        if(error.code==='ENOENT'){
            await writeTasks([]);
            return [];
        }
        if (error instanceof SyntaxError){
            throw new Error('Invalid JSON');
        }
        throw error;
    }    
}

export async function writeTasks(tasks) {
    const data = JSON.stringify(tasks, null, 2);
    await fs.mkdir('data', { recursive: true });
    await fs.writeFile('data/tasks.json', data, 'utf8');
}