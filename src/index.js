/**
 * The file is responsible for communicating with the user.
 */

import process from 'node:process'
import { readTasks, writeTasks } from './file-store.js';


const command = process.argv[2];
const value = process.argv[3];

async function main() {
    if(command==='add'){
        if (!value || !value.trim()){
            console.log('Invalid value');
            return;
        }
        console.log('Command: ', command);
        console.log('Value: ', value);
    } else if (command==='list') {
        console.log('Command: ', command);
    } else {
        console.log('Unknown command');
    }
}
