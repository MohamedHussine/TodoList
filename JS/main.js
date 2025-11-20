/* 
2-check if the task is exist//
4-complete all tasks
5-add tasks to local storage
*/
let finishAll = document.querySelector('.button-all .finish-task');
let deleteAll = document.querySelector('.button-all .delete-all');
let theInput = document.querySelector('.add-task input');
let addButton = document.querySelector('.add-task .plus');
let taskContaier = document.querySelector('.tasks-content');
let tasksCount = document.querySelector('.task-count span');
let taskCmplete = document.querySelector('.task-completed span');
window.onload = function(){
    theInput.focus();
}
addButton.onclick = function(){
    if(theInput.value === ''){
        Swal.fire({
            title: "Very Nice!",
            text: "You Must Write Tasks at The first",
            icon:"error"   
          })
    }else {
        let text = document.createTextNode(theInput.value);
        let noTaskMessage = document.querySelector(".no-tasks-message");
        if(document.body.contains(document.querySelector(".no-tasks-message"))){
            noTaskMessage.remove();
        }
       
        let mainSpan = document.createElement('span');
        let deleteSpan = document.createElement('span');
        let deleteText = document.createTextNode("Delete");
        mainSpan.classList = 'tasks-box';
        deleteSpan.classList = 'delete';
        mainSpan.appendChild(text);
        deleteSpan.appendChild(deleteText);
        mainSpan.appendChild(deleteSpan);
        taskContaier.appendChild(mainSpan);
        theInput.value = '';
        theInput.focus();
    } 
    calaculateTasks();
}
document.addEventListener('click',function(e){
    if(e.target.className === 'delete'){
        e.target.parentNode.remove();
        if(taskContaier.childElementCount == ''){
            addTextToSpan();
        }
    }
    if(e.target.classList.contains('tasks-box')){
        e.target.classList.toggle('finished');
        
    }
    

    calaculateTasks();
});
function addTextToSpan(){
    let msSpan = document.createElement('span');
    let textmsSpan = document.createTextNode("No Task To Show");
    msSpan.appendChild(textmsSpan);
    msSpan.classList = 'no-tasks-message';
    taskContaier.appendChild(msSpan);
}
function calaculateTasks(){
    tasksCount.innerHTML = document.querySelectorAll('.tasks-content .tasks-box').length;
    taskCmplete.innerHTML = document.querySelectorAll('.tasks-box.finished').length;
}
deleteAll.onclick =function (){
     taskContaier.innerHTML = '';
     addTextToSpan();


}
finishAll.onclick = function (){

    
}