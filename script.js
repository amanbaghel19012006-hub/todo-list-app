const inputBox = document.getElementById('inputBox')
const addBtn = document.getElementById('addBtn')
const todoList = document.getElementById('todoList')

let editTodo = null

// Function to add to do
const addTodo = () => {
     const inputText = inputBox.value.trim();
     if(inputText.length <= 0){
          alert('Write Something')
          return false;
     }

     if(addBtn.value === 'Edit'){
          const oldText = editTodo.target.previousElementSibling.innerHTML;
          editTodo.target.previousElementSibling.innerHTML = inputText
          editLocalTodos(oldText, inputText)
          addBtn.value = 'Add';
          inputBox.value = ''
     }
     else{
          const li = document.createElement('li');
          const p = document.createElement('p');
          p.innerHTML = inputText;
          li.appendChild(p);

          const editBtn = document.createElement('button');
          editBtn.textContent = "Edit";
          editBtn.classList.add('btn','editBtn')
          li.appendChild(editBtn);

          const deleteBtn = document.createElement('button');
          deleteBtn.textContent = "Remove";
          deleteBtn.classList.add('btn','deleteBtn')
          li.appendChild(deleteBtn);

          todoList.appendChild(li)
          inputBox.value = "";

          saveLocalTodos(inputText)
     }
}

// function to update to do
const updateTodo = (e) => {
  if(e.target.innerHTML === 'Remove'){
     const todoText = e.target.parentElement.querySelector('p').innerHTML;
     todoList.removeChild(e.target.parentElement)
     deleteLocalTodos(todoText);
  }
  
  if(e.target.innerHTML === 'Edit'){
     inputBox.value = e.target.previousElementSibling.innerHTML
     inputBox.focus()
     addBtn.value = 'Edit'
     editTodo = e;
  }
}

// function to save local todo
const saveLocalTodos = (todo) => {
  let todos;
  if(localStorage.getItem('todos') === null){
     todos = []
  }
  else{
     todos = JSON.parse(localStorage.getItem('todos'))       
  }
                 
  todos.push(todo)
  localStorage.setItem('todos',JSON.stringify(todos))
}

// function to get local todo
const getLocalTodos = () => {
  let todos;
  if(localStorage.getItem('todos') === null){
     todos = []
  }
  else{
     todos = JSON.parse(localStorage.getItem('todos'))      
     todos.forEach(todo => {
          const li = document.createElement('li');
          const p = document.createElement('p');
          p.innerHTML = todo;
          li.appendChild(p);

          const editBtn = document.createElement('button');
          editBtn.textContent = "Edit";
          editBtn.classList.add('btn','editBtn')
          li.appendChild(editBtn);

          const deleteBtn = document.createElement('button');
          deleteBtn.textContent = "Remove";
          deleteBtn.classList.add('btn','deleteBtn')
          li.appendChild(deleteBtn);

          todoList.appendChild(li)
     }) 
  }
}

// function to delete local todo
const deleteLocalTodos = (todoText) => {
  let todos;
  if(localStorage.getItem('todos') === null){
     todos = []
  }
  else{
     todos = JSON.parse(localStorage.getItem('todos'))       
  }

  let todosIndex = todos.indexOf(todoText)
  if (todosIndex > -1) {
     todos.splice(todosIndex, 1)
  }
  localStorage.setItem('todos', JSON.stringify(todos))
}

// function to edit local todo
const editLocalTodos = (oldTodo, newTodo) => {
   let todos = JSON.parse(localStorage.getItem('todos'))
   let todoIndex = todos.indexOf(oldTodo)
   if (todoIndex > -1) {
     todos[todoIndex] = newTodo
   }
   localStorage.setItem('todos', JSON.stringify(todos))
}

document.addEventListener('DOMContentLoaded', getLocalTodos)
addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', updateTodo)