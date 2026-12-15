const title = document.getElementById("title");
title.textContent = "Daniel's Tasks"
const list = document.getElementById("taskList");
function showTask(task){
    const item = document.createElement ("li")
    item.textContent = task;
    list.appendChild(item);
}
showTask("Buy Bread")
showTask("Buy Food")
showTask("Arrange the clothes")