const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
addBtn.addEventListener("click", function(){
    const taskText = taskInput.value.trim();
    if(taskText === ""){
        alert("Vui lòng nhập công việc!");
        return;
    }
    const li = document.createElement("li");
    li.innerHTML = `
        ${taskText}
        <button class="delete-btn">X</button>
    `;
    const deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function(){
        li.remove();
    });
    taskList.appendChild(li);
    taskInput.value = "";
});
// add task feature