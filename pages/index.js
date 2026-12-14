import "core-js";
import "./index.css";
import { v4 as uuidv4 } from "uuid";
import { initialTodos, validationConfig } from "../utils/constants.js";
import Todo from "../components/Todo.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import PopupWithForm from "../components/PopupWithForm.js";
import TodoCounter from "../components/TodoCounter.js";

const addTodoButton = document.querySelector(".button_action_add");
const addTodoForm = document.forms["add-todo-form"];
const newTodoValidator = new FormValidator(validationConfig, addTodoForm);
const todoCounter = new TodoCounter(initialTodos, ".counter__text");

newTodoValidator.enableValidation();

const addTodoPopupInstance = new PopupWithForm(
  "#add-todo-popup",
  ({ name, date: dateInput }) => {
    const date = new Date(dateInput);
    date.setMinutes(date.getMinutes() + date.getTimezoneOffset());

    renderTodo({ name, date, id: uuidv4() });
    todoCounter.updateTotal(true);
    newTodoValidator.resetValidation();
    addTodoPopupInstance.close();
  },
);

const section = new Section({
  items: initialTodos,
  renderer: (item) => generateTodo(item),
  containerSelector: ".todos__list",
});

addTodoPopupInstance.setEventListeners();

function handleCheck(completed) {
  todoCounter.updateCompleted(completed);
}

function handleDelete() {
  todoCounter.updateTotal(false);
}

const generateTodo = (data) => {
  const todoItem = new Todo(data, "#todo-template", handleCheck, handleDelete);
  const todoElement = todoItem.getView();
  return todoElement;
};

const renderTodo = (item) => {
  const todo = generateTodo(item);
  section.addItem(todo);
};

section.renderItems();

addTodoButton.addEventListener("click", () => {
  addTodoPopupInstance.open();
});
