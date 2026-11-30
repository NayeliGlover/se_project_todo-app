import { v4 as uuidv4 } from "https://jspm.dev/uuid";
import { initialTodos, validationConfig } from "../utils/constants.js";
import Todo from "../components/Todo.js";
import FormValidator from "../components/FormValidator.js";
 import Section from "../components/Section.js";
import PopupWithForm from "../components/PopupWithForm.js";


const addTodoButton = document.querySelector(".button_action_add");
const addTodoPopup = document.querySelector("#add-todo-popup");
const addTodoForm = addTodoPopup.querySelector(".popup__form");
const newTodoValidator = new FormValidator(validationConfig, addTodoForm);
newTodoValidator.enableValidation();
const section = new Section({
   items: initialTodos,
   renderer:(item) => generateTodo(item),
   containerSelector: ".todos__list"
});
const addTodoPopupInstance = new PopupWithForm({
  
  popupSelector: "#add-todo-popup",
  handleFormSubmit: (values) => {},
});


addTodoPopupInstance.setEventListeners();

const generateTodo = (data) => {
  const todoItem = new Todo(data, "#todo-template");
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

addTodoForm.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const name = evt.target.name.value;
  const dateInput = evt.target.date.value;

  const date = new Date(dateInput);
  date.setMinutes(date.getMinutes() + date.getTimezoneOffset());

  const id = uuidv4();
  const values = { name, date, id };

  renderTodo(values);
  newTodoValidator.resetValidation();
  addTodoPopupInstance.close();
});
