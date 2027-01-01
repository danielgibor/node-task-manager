/**
 * The file is responsible for communicating with the user.
 */
// Import Node.js process module and task service functions
import process from 'node:process';
import { addTask, listTasks, completeTask, deleteTask, searchTasks } from './task-service.js';

async function main() {
    const command = process.argv[2];
    const value = process.argv[3];
    try {
        switch (command) {
            case 'add':
                await addTask(value);
                console.log('Task added successfully');
                break;
            case 'list':
                await listTasks();
                break;
            case 'complete':
                if (!value) {
                    console.error('Error: Missing task ID.');
                    process.exitCode = 1;
                    return;
                }
                await completeTask(value);
                console.log('Task completed successfully');
                break;
            case 'delete':
                if (!value) {
                    console.error('Error: Missing task ID.');
                    process.exitCode = 1;
                    return;
                }
                await deleteTask(value);
                console.log('Task deleted successfully');
                break;
            case 'search':
                if (!value) {
                    console.error('Error: Missing search query.');
                    process.exitCode = 1;
                    return;
                }
                await searchTasks(value);
                break;
            case 'clear':
                await clearTasks();
                console.log('All tasks cleared successfully');
                break;
            case undefined:
                console.log(`Usage:
node src/index.js add "Task title"
node src/index.js list
node src/index.js complete <id>
node src/index.js delete <id>
node src/index.js search <query>
node src/index.js clear`);
                break;
            default:
                console.error('Unknown command');
                process.exitCode = 1;
                break;
        }
    } catch (error) {
        console.error('Error:', error.message);
        process.exitCode = 1;
    }
}


main();

