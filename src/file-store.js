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
            return [];
        }
        if (error instanceof SyntaxError){
            throw new Error('Invalid JSON');
        }
        throw error;
    }    
}
