const todoInput = document.querySelector("#todo-input");
const addButton = document.querySelector("#add-button");
const todoList = document.querySelector("#todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach(function (todo, index) {
    const newTodo = document.createElement("li");
    const todoContent = document.createElement("span");
    const deleteButton = document.createElement("button");

    todoContent.textContent = todo;
    deleteButton.textContent = "삭제";

    deleteButton.addEventListener("click", function () {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    newTodo.appendChild(todoContent);
    newTodo.appendChild(deleteButton);
    todoList.appendChild(newTodo);
  });
}

function addTodo() {
  const todoText = todoInput.value.trim();

  if (todoText === "") {
    alert("할 일을 입력해 주세요.");
    return;
  }

  todos.push(todoText);
  saveTodos();
  renderTodos();

  todoInput.value = "";
  todoInput.focus();
}

addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});

renderTodos();