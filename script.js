const taskContainer = document.querySelector(".taskContainer");
const input = document.querySelector(".input");
const addBtn = document.querySelector(".addBtn");

function defaultDisplay(){
    let display = localStorage.getItem("tasks")
    if(display === null){
        return []
    }else{
        return JSON.parse(display)
    }
}

function saveTask(tasks){
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function showTask(){
    taskContainer.innerHTML = ""
    let items = defaultDisplay()
      items.forEach((element, index) => {
        let li = document.createElement("li");
        li.innerHTML += `
            <span class="taskDisplay">${element.task}</span> <input type="checkbox" ${
          element.completed ? "checked" : ""}/><button class="deleteBtn">Delete</button>
          <button class="editBtn">Edit</button>
        `;
        li.querySelector("input").addEventListener("change", function(e){
            items[index].completed = e.target.checked
            saveTask(items)
        })
        li.querySelector(".deleteBtn").addEventListener("click", function(){
            items.splice(index, 1)
            saveTask(items)
            showTask()
        })
        li.querySelector(".editBtn").addEventListener("click", function(){
            startEdit(li, items, index)
        })
        taskContainer.appendChild(li);
      })
}

function startEdit(li, items, index) {
  let span = li.querySelector(".taskDisplay");
  let oldText = span.innerText;

  let editInput = document.createElement("input");
  editInput.value = oldText;
  editInput.className = "taskDisplay";

  let saveBtn = document.createElement("button");
  saveBtn.innerText = "Save";
  saveBtn.className = "saveBtn";

  let cancelBtn = document.createElement("button");
  cancelBtn.innerText = "Cancel";
  cancelBtn.className = "deleteBtn";

  span.replaceWith(editInput);
  li.querySelector(".editBtn").replaceWith(cancelBtn);
  li.querySelector(".deleteBtn").replaceWith(saveBtn);
  editInput.focus();

  saveBtn.addEventListener("click", function () {
    let newValue = editInput.value.trim();
    if (newValue === "") return showTask();
    items[index].task = newValue;
    saveTask(items);
    showTask();
  });
  cancelBtn.addEventListener("click", function () {
    showTask();
  });
}

addBtn.addEventListener("click", function(){
    let inputVal = input.value
    if(inputVal.trim() === "") return
    let tasks = defaultDisplay();
    tasks.push({
        task: inputVal,
        completed : false
    })
    saveTask(tasks)
    showTask()
    input.value = "";
})
showTask()