let cl = console.log;


let todoArr = [
    {
        todoItem: 'CSS',
        todoId: 'f5d19452-bf3c-446f-910e-15d9419b2b60'

    },
    {
        todoItem: 'JS and Es6',
        todoId: '158d6352-0629-463d-b032-be9dfbd75c94'
    }
]

const todoForm = document.getElementById('todoForm');
const controltodoItem = document.getElementById('todoItem');
const todoAddBtn = document.getElementById('todoAddBtn');
const todoUpdateBtn = document.getElementById('todoUpdateBtn')

function snackBar(msg,iconVlaue){
   Swal.fire({
     title : msg,
     timer : 3000,
     icon : iconVlaue
   })
}



function CreateList(arr){
    let result = ` <ul class="list-group">`

  arr.forEach((ele)=>{
    result += `
                   
                            <li id ="${ele.todoId}" class="list-group-item justify-content-between d-flex align-item-center">
                                <strong>${ele.todoItem}</strong>
                                <div>
                                    <i onclick="OnEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                                   <i onclick="OnRemove(this)" class="fa-solid fa-trash fa-2 text-danger role-button"></i> 
                                </div>
                            </li>
    `

    result += `</ul>`

    let todoContainer = document.getElementById('todoContainer')
    todoContainer.innerHTML = result
  })

}
CreateList(todoArr);


function onTodoSubmit (eve){
    // cl('clicked!!!')
    eve.preventDefault();

    let TODO_OBJ = {
        todoItem : controltodoItem.value,
        todoId : Date.now().toString()
    }
    todoForm.reset();

    todoArr.unshift(TODO_OBJ);

    let li = document.createElement('li');
    li.id = TODO_OBJ.todoId

    li.className = `list-group-item justify-content-between d-flex align-item-center`
    
    li.innerHTML = `
                                <strong>${TODO_OBJ.todoItem}</strong>
                                <div>
                                    <i onclick="OnEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                                   <i onclick="OnRemove(this)" class="fa-solid fa-trash fa-2 text-danger role-button"></i> 
                                </div>
    `

    let ul = document.querySelector('#todoContainer ul')
    ul.append(li)

  snackBar(`The TodoItem ${TODO_OBJ.todoItem} is Added successfully !!!`, `success`)

}


function OnRemove(ele){
    let REMOVE_ID = ele.closest('li').id

    let getConfirm = confirm(`Are you sure , you want to remove the todoItem with id ${REMOVE_ID}`)
    if(getConfirm){
    let GetIndex = todoArr.findIndex(t=> t.todoId === REMOVE_ID);

    todoArr.splice(GetIndex,1);

    ele.closest('li').remove();

    snackBar(`The TodoItem with id ${REMOVE_ID} is Remove SuccessFully!!! `, `success`)
    }
}

let EDIT_ID
function OnEdit(ele){
    EDIT_ID = ele.closest('li').id

    EDIT_OBJ  = todoArr.find(t => t.todoId === EDIT_ID)

    controltodoItem.value = EDIT_OBJ.todoItem
    todoAddBtn.classList.add('d-none')
    todoUpdateBtn.classList.remove('d-none')

}

function onTodoUpdate( ele){
    let UPDATED_OBJ ={
        todoItem : controltodoItem.value,
        todoId : EDIT_ID
    }
    todoForm.reset();

    let GetIndex = todoArr.findIndex(t => t.todoId === EDIT_ID)

    todoArr[GetIndex] = UPDATED_OBJ
    todoAddBtn.classList.remove('d-none');
    todoUpdateBtn.classList.add('d-none')

    let li = document.getElementById(EDIT_ID).firstElementChild

    li.innerText = UPDATED_OBJ.todoItem

    snackBar(`The TodoItem with ${UPDATED_OBJ.todoId} UPdated Successfully !!`, `success`)

}





todoForm.addEventListener('submit', onTodoSubmit)

 todoUpdateBtn.addEventListener('click', onTodoUpdate)








