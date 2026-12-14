const tasks=[];
function addTask(task) {
    tasks.push(task)
    console.log(`Added: ${task}. You have ${tasks.length} task`)
}
addTask("Buy Bread")
addTask("Buy Food")
addTask("Close the Door")