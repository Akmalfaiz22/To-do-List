let taskBox = document.getElementById('taskbox');
let buttons = document.getElementById('btn');
let taskList = document.getElementById('tasklist');

    buttons.addEventListener('click', (e)=>{
     if(taskBox.value != "") {
        let newTask = document.createElement('li');
        taskList.appendChild(newTask);
        newTask.innerHTML = taskBox.value ;
        taskBox.value = "";
        deleteTask(newTask)
     } else {
       taskBox.value = "Please Enter Value";
     }
    })

    function deleteTask(newTask) {
   
     const deleteBtn = document.createElement('button');
     deleteBtn.textContent = 'delete';
     newTask.appendChild(deleteBtn);
    
     deleteBtn.addEventListener('click',  (e)=>{
     newTask.remove();
     });
    
    };
 
