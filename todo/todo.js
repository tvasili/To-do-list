const fs = require('fs');
const file = "./tasks.json";

const loadingTasks = () => {
    try {
        const data = fs.readFileSync(file, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const saveTask = (tasks) => {
    const dataJson = JSON.stringify(tasks, null, 2);
    fs.writeFileSync(file, dataJson);
};

const addTask = (task) => {
    if (!task) {
        console.log("Please provide a task description.");
        return;
    }
    const tasks = loadingTasks();
    tasks.push({ task });
    saveTask(tasks);
    console.log("Task was added:", task);
};

const listTask = () => {
    const tasks = loadingTasks();
    if (tasks.length === 0) {
        console.log("No tasks found.");
        return;
    }
    tasks.forEach((item, index) => {
        console.log(`${index + 1}. ${item.task}`);
    });
};

const removeTask = (index) => {
    const tasks = loadingTasks();
    if (isNaN(index) || index < 1 || index > tasks.length) {
        console.log("Invalid task number.");
        return;
    }
    const removed = tasks.splice(index - 1, 1);
    saveTask(tasks);
    console.log("Task removed:", removed[0].task);
};

const command = process.argv[2];
const argument = process.argv.slice(3).join(" ");

if (command === 'add') {
    addTask(argument);
} else if (command === 'list') {
    listTask();
} else if (command === 'remove') {
    removeTask(parseInt(argument, 10));
} else {
    console.log("Command not found");
}
