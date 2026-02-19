function addTask(){
    const newTask=document.createElement('li') //to create a new li for new task
    const taskList=document.getElementById('taskList') //to access the task ul
    // @ts-ignore
    taskList.appendChild(newTask) //appending a new task into the list
    // @ts-ignore
    newTask.textContent=document.getElementById('inputTask').value 
    // @ts-ignore
    document.getElementById('inputTask').value = ""
    taskMarking(newTask)
    deleteTask(newTask)
}

function deleteTask(newTask){
    const deleteBtn=document.createElement('button')
    deleteBtn.textContent="Delete"
    newTask.appendChild(deleteBtn)
    deleteBtn.onclick=function(){
        newTask.remove()
    }
}

function taskMarking(newTask){
    const toggleBtn=document.createElement('button')
    toggleBtn.textContent="Incomplete"

    toggleBtn.onclick=function(){
        if(toggleBtn.textContent==="Incomplete"){
            toggleBtn.textContent="Completed"
            newTask.style.opacity = "0.6"
        }
        else{
            toggleBtn.textContent="Incomplete"
            newTask.style.opacity = "1"
        }
    }
    newTask.appendChild(toggleBtn)
}