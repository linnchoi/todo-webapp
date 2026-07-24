const todoInput = document.querySelector("#todo-input");
const addButton = document.querySelector("#add-button");
const todoList = document.querySelector("#todo-list");

function addTodo() {
  const todoText = todoInput.value.trim();

  if (todoText === "") {
    alert("할 일을 입력해 주세요.");
    return;
  }

  const newTodo = document.createElement("li");
  const todoContent = document.createElement("span");
  const deleteButton = document.createElement("button");

  todoContent.textContent = todoText;
  deleteButton.textContent = "삭제";

  deleteButton.addEventListener("click", function () {
    newTodo.remove();
  });

  newTodo.appendChild(todoContent);
  newTodo.appendChild(deleteButton);
  todoList.appendChild(newTodo);

  todoInput.value = "";
  todoInput.focus();
}

addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});