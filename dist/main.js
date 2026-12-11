/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./components/FormValidator.js"
/*!*************************************!*\
  !*** ./components/FormValidator.js ***!
  \*************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nclass FormValidator {\n  constructor(settings, formEl) {\n    this._formEl = formEl;\n    this._inputSelector = settings.inputSelector;\n    this._submitButtonSelector = settings.submitButtonSelector;\n    this._errorClass = settings.errorClass;\n    this._inputErrorClass = settings.inputErrorClass;\n    this._inactiveButtonClass = settings.inactiveButtonClass;\n\n    this._inputList = Array.from(\n      this._formEl.querySelectorAll(this._inputSelector),\n    );\n    this._buttonElement = this._formEl.querySelector(\n      this._submitButtonSelector,\n    );\n  }\n\n  _showInputError(inputElement, errorMessage) {\n    const errorElementId = `#${inputElement.id}-error`;\n    const errorElement = this._formEl.querySelector(errorElementId);\n    inputElement.classList.add(this._inputErrorClass);\n    errorElement.textContent = errorMessage;\n    errorElement.classList.add(this._errorClass);\n  }\n\n  _hideInputError(inputElement) {\n    const errorElementId = `#${inputElement.id}-error`;\n    const errorElement = this._formEl.querySelector(errorElementId);\n    inputElement.classList.remove(this._inputErrorClass);\n    errorElement.classList.remove(this._errorClass);\n    errorElement.textContent = \"\";\n  }\n\n  _checkInputValidity(inputElement) {\n    if (!inputElement.validity.valid) {\n      this._showInputError(inputElement, inputElement.validationMessage);\n    } else {\n      this._hideInputError(inputElement);\n    }\n  }\n\n  _hasInvalidInput() {\n    return this._inputList.some((inputElement) => {\n      return !inputElement.validity.valid;\n    });\n  }\n\n  _toggleButtonState() {\n    if (this._hasInvalidInput()) {\n      this._buttonElement.classList.add(this._inactiveButtonClass);\n      this._buttonElement.disabled = true;\n    } else {\n      this._buttonElement.classList.remove(this._inactiveButtonClass);\n      this._buttonElement.disabled = false;\n    }\n  }\n\n  _setEventListeners() {\n    this._toggleButtonState();\n\n    this._inputList.forEach((inputElement) => {\n      inputElement.addEventListener(\"input\", () => {\n        this._checkInputValidity(inputElement);\n        this._toggleButtonState();\n      });\n    });\n  }\n\n  enableValidation() {\n    this._formEl.addEventListener(\"submit\", (evt) => {\n      evt.preventDefault();\n    });\n    this._setEventListeners();\n  }\n\n  resetValidation() {\n    this._formEl.reset();\n\n    this._inputList.forEach((inputElement) => {\n      this._hideInputError(inputElement);\n    });\n\n    this._toggleButtonState();\n  }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FormValidator);\n\n\n//# sourceURL=webpack://se_project_todo-app/./components/FormValidator.js?\n}");

/***/ },

/***/ "./components/Popup.js"
/*!*****************************!*\
  !*** ./components/Popup.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nclass Popup {\n  constructor(popupSelector) {\n    this._popupElement = document.querySelector(popupSelector);\n    this._popupCloseBtn = this._popupElement.querySelector(\".popup__close\");\n    this._handleEscapeClose = this._handleEscapeClose.bind(this);\n  }\n\n  _handleEscapeClose(evt) {\n    if (evt.key === \"Escape\") {\n      this.close();\n    }\n  }\n  open() {\n    this._popupElement.classList.add(\"popup_visible\");\n    document.addEventListener(\"keyup\", this._handleEscapeClose);\n  }\n  close() {\n    this._popupElement.classList.remove(\"popup_visible\");\n    document.removeEventListener(\"keyup\", this._handleEscapeClose);\n  }\n  setEventListeners() {\n    this._popupCloseBtn.addEventListener(\"click\", () => {\n      this.close();\n    });\n    this._popupElement.addEventListener(\"mousedown\", (evt) => {\n      if (evt.target === this._popupElement) {\n        this.close();\n      }\n    });\n  }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Popup);\n\n\n//# sourceURL=webpack://se_project_todo-app/./components/Popup.js?\n}");

/***/ },

/***/ "./components/PopupWithForm.js"
/*!*************************************!*\
  !*** ./components/PopupWithForm.js ***!
  \*************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _Popup_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Popup.js */ \"./components/Popup.js\");\n\n\nclass PopupWithForm extends _Popup_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"] {\n  constructor(popupSelector, handleFormSubmit) {\n    super(popupSelector);\n    this._handleFormSubmit = handleFormSubmit;\n    this._popupForm = this._popupElement.querySelector(\".popup__form\");\n    this._inputList = this._popupForm.querySelectorAll(\".popup__input\");\n  }\n\n  _getInputValues() {\n    const values = {};\n    this._inputList.forEach((input) => {\n      values[input.name] = input.value;\n    });\n    return values;\n  }\n\n  setEventListeners() {\n    super.setEventListeners();\n    this._popupForm.addEventListener(\"submit\", (evt) => {\n      evt.preventDefault();\n      this._handleFormSubmit(this._getInputValues());\n    });\n  }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PopupWithForm);\n\n\n//# sourceURL=webpack://se_project_todo-app/./components/PopupWithForm.js?\n}");

/***/ },

/***/ "./components/Section.js"
/*!*******************************!*\
  !*** ./components/Section.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nclass Section {\n  constructor({ items, renderer, containerSelector }) {\n    this._items = items;\n    this._renderer = renderer;\n    this._container = document.querySelector(containerSelector);\n  }\n  renderItems() {\n    this._items.forEach((item) => {\n      const element = this._renderer(item);\n      this.addItem(element);\n    });\n  }\n  addItem(element) {\n    this._container.append(element);\n  }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Section);\n\n\n//# sourceURL=webpack://se_project_todo-app/./components/Section.js?\n}");

/***/ },

/***/ "./components/Todo.js"
/*!****************************!*\
  !*** ./components/Todo.js ***!
  \****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nclass Todo {\n  constructor(data, selector, handleCheck, handleDelete) {\n    this._data = data;\n    this._todoTemplate = document.querySelector(selector);\n    this._handleCheck = handleCheck;\n    this._handleDelete = handleDelete;\n  }\n\n  _generateCheckboxEl() {\n    this._todoCheckboxEl = this._todoElement.querySelector(\".todo__completed\");\n    this._todoLabel = this._todoElement.querySelector(\".todo__label\");\n\n    this._todoCheckboxEl.checked = this._data.completed ?? false;\n    this._todoCheckboxEl.id = `todo-${this._data.id}`;\n    this._todoLabel.setAttribute(\"for\", `todo-${this._data.id}`);\n  }\n\n  _setEventListeners() {\n    this._todoDeleteBtn = this._todoElement.querySelector(\".todo__delete-btn\");\n    this._todoDeleteBtn.addEventListener(\"click\", () => {\n      if (this._data.completed) {\n        this._handleCheck(false);\n      }\n\n      this._todoElement.remove();\n      this._handleDelete();\n    });\n\n    this._todoCheckboxEl.addEventListener(\"change\", () => {\n      this._data.completed = this._todoCheckboxEl.checked;\n      this._handleCheck(this._data.completed);\n    });\n  }\n\n  getView() {\n    this._todoElement = this._todoTemplate.content\n      .querySelector(\".todo\")\n      .cloneNode(true);\n\n    const todoNameEl = this._todoElement.querySelector(\".todo__name\");\n    const todoDate = this._todoElement.querySelector(\".todo__date\");\n\n    todoNameEl.textContent = this._data.name;\n\n    const dueDate = new Date(this._data.date);\n    if (!isNaN(dueDate)) {\n      todoDate.textContent = `Due: ${dueDate.toLocaleString(\"en-US\", {\n        year: \"numeric\",\n        month: \"short\",\n        day: \"numeric\",\n      })}`;\n    }\n\n    this._generateCheckboxEl();\n    this._setEventListeners();\n\n    return this._todoElement;\n  }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Todo);\n\n\n//# sourceURL=webpack://se_project_todo-app/./components/Todo.js?\n}");

/***/ },

/***/ "./components/TodoCounter.js"
/*!***********************************!*\
  !*** ./components/TodoCounter.js ***!
  \***********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nclass TodoCounter {\n  constructor(todos, selector) {\n    this._element = document.querySelector(selector);\n    this._total = todos.length;\n    this._completed = todos.filter((todo) => todo.completed).length;\n    this._updateText();\n  }\n\n  updateCompleted = (increment) => {\n    this._completed += increment ? 1 : -1;\n    this._updateText();\n  };\n\n  updateTotal = (increment) => {\n    this._total += increment ? 1 : -1;\n    this._updateText();\n  };\n\n  _updateText() {\n    this._element.textContent = `Showing ${this._completed} out of ${this._total} completed`;\n  }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TodoCounter);\n\n\n//# sourceURL=webpack://se_project_todo-app/./components/TodoCounter.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/regex.js"
/*!*****************************************!*\
  !*** ./node_modules/uuid/dist/regex.js ***!
  \*****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i);\n\n\n//# sourceURL=webpack://se_project_todo-app/./node_modules/uuid/dist/regex.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/rng.js"
/*!***************************************!*\
  !*** ./node_modules/uuid/dist/rng.js ***!
  \***************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ rng)\n/* harmony export */ });\nconst rnds8 = new Uint8Array(16);\nfunction rng() {\n    return crypto.getRandomValues(rnds8);\n}\n\n\n//# sourceURL=webpack://se_project_todo-app/./node_modules/uuid/dist/rng.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/stringify.js"
/*!*********************************************!*\
  !*** ./node_modules/uuid/dist/stringify.js ***!
  \*********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   unsafeStringify: () => (/* binding */ unsafeStringify)\n/* harmony export */ });\n/* harmony import */ var _validate_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./validate.js */ \"./node_modules/uuid/dist/validate.js\");\n\nconst byteToHex = [];\nfor (let i = 0; i < 256; ++i) {\n    byteToHex.push((i + 0x100).toString(16).slice(1));\n}\nfunction unsafeStringify(arr, offset = 0) {\n    return (byteToHex[arr[offset + 0]] +\n        byteToHex[arr[offset + 1]] +\n        byteToHex[arr[offset + 2]] +\n        byteToHex[arr[offset + 3]] +\n        '-' +\n        byteToHex[arr[offset + 4]] +\n        byteToHex[arr[offset + 5]] +\n        '-' +\n        byteToHex[arr[offset + 6]] +\n        byteToHex[arr[offset + 7]] +\n        '-' +\n        byteToHex[arr[offset + 8]] +\n        byteToHex[arr[offset + 9]] +\n        '-' +\n        byteToHex[arr[offset + 10]] +\n        byteToHex[arr[offset + 11]] +\n        byteToHex[arr[offset + 12]] +\n        byteToHex[arr[offset + 13]] +\n        byteToHex[arr[offset + 14]] +\n        byteToHex[arr[offset + 15]]).toLowerCase();\n}\nfunction stringify(arr, offset = 0) {\n    const uuid = unsafeStringify(arr, offset);\n    if (!(0,_validate_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(uuid)) {\n        throw TypeError('Stringified UUID is invalid');\n    }\n    return uuid;\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (stringify);\n\n\n//# sourceURL=webpack://se_project_todo-app/./node_modules/uuid/dist/stringify.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/v4.js"
/*!**************************************!*\
  !*** ./node_modules/uuid/dist/v4.js ***!
  \**************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _rng_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rng.js */ \"./node_modules/uuid/dist/rng.js\");\n/* harmony import */ var _stringify_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stringify.js */ \"./node_modules/uuid/dist/stringify.js\");\n\n\nfunction v4(options, buf, offset) {\n    if (!buf && !options && crypto.randomUUID) {\n        return crypto.randomUUID();\n    }\n    return _v4(options, buf, offset);\n}\nfunction _v4(options, buf, offset) {\n    options = options || {};\n    const rnds = options.random ?? options.rng?.() ?? (0,_rng_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n    if (rnds.length < 16) {\n        throw new Error('Random bytes length must be >= 16');\n    }\n    rnds[6] = (rnds[6] & 0x0f) | 0x40;\n    rnds[8] = (rnds[8] & 0x3f) | 0x80;\n    if (buf) {\n        offset = offset || 0;\n        if (offset < 0 || offset + 16 > buf.length) {\n            throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);\n        }\n        for (let i = 0; i < 16; ++i) {\n            buf[offset + i] = rnds[i];\n        }\n        return buf;\n    }\n    return (0,_stringify_js__WEBPACK_IMPORTED_MODULE_1__.unsafeStringify)(rnds);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (v4);\n\n\n//# sourceURL=webpack://se_project_todo-app/./node_modules/uuid/dist/v4.js?\n}");

/***/ },

/***/ "./node_modules/uuid/dist/validate.js"
/*!********************************************!*\
  !*** ./node_modules/uuid/dist/validate.js ***!
  \********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _regex_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./regex.js */ \"./node_modules/uuid/dist/regex.js\");\n\nfunction validate(uuid) {\n    return typeof uuid === 'string' && _regex_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].test(uuid);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (validate);\n\n\n//# sourceURL=webpack://se_project_todo-app/./node_modules/uuid/dist/validate.js?\n}");

/***/ },

/***/ "./pages/index.js"
/*!************************!*\
  !*** ./pages/index.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! uuid */ \"./node_modules/uuid/dist/v4.js\");\n/* harmony import */ var _utils_constants_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/constants.js */ \"./utils/constants.js\");\n/* harmony import */ var _components_Todo_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/Todo.js */ \"./components/Todo.js\");\n/* harmony import */ var _components_FormValidator_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/FormValidator.js */ \"./components/FormValidator.js\");\n/* harmony import */ var _components_Section_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/Section.js */ \"./components/Section.js\");\n/* harmony import */ var _components_PopupWithForm_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/PopupWithForm.js */ \"./components/PopupWithForm.js\");\n/* harmony import */ var _components_TodoCounter_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/TodoCounter.js */ \"./components/TodoCounter.js\");\n\n\n\n\n\n\n\n\nconst addTodoButton = document.querySelector(\".button_action_add\");\nconst addTodoForm = document.forms[\"add-todo-form\"];\nconst newTodoValidator = new _components_FormValidator_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"](_utils_constants_js__WEBPACK_IMPORTED_MODULE_1__.validationConfig, addTodoForm);\nconst todoCounter = new _components_TodoCounter_js__WEBPACK_IMPORTED_MODULE_6__[\"default\"](_utils_constants_js__WEBPACK_IMPORTED_MODULE_1__.initialTodos, \".counter__text\");\n\nnewTodoValidator.enableValidation();\n\nconst addTodoPopupInstance = new _components_PopupWithForm_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"](\n  \"#add-todo-popup\",\n  ({ name, date: dateInput }) => {\n    const date = new Date(dateInput);\n    date.setMinutes(date.getMinutes() + date.getTimezoneOffset());\n\n    renderTodo({ name, date, id: (0,uuid__WEBPACK_IMPORTED_MODULE_0__[\"default\"])() });\n    todoCounter.updateTotal(true);\n    newTodoValidator.resetValidation();\n    addTodoPopupInstance.close();\n  },\n);\n\nconst section = new _components_Section_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"]({\n  items: _utils_constants_js__WEBPACK_IMPORTED_MODULE_1__.initialTodos,\n  renderer: (item) => generateTodo(item),\n  containerSelector: \".todos__list\",\n});\n\naddTodoPopupInstance.setEventListeners();\n\nfunction handleCheck(completed) {\n  todoCounter.updateCompleted(completed);\n}\n\nfunction handleDelete() {\n  todoCounter.updateTotal(false);\n}\n\nconst generateTodo = (data) => {\n  const todoItem = new _components_Todo_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"](data, \"#todo-template\", handleCheck, handleDelete);\n  const todoElement = todoItem.getView();\n  return todoElement;\n};\n\nconst renderTodo = (item) => {\n  const todo = generateTodo(item);\n  section.addItem(todo);\n};\n\nsection.renderItems();\n\naddTodoButton.addEventListener(\"click\", () => {\n  addTodoPopupInstance.open();\n});\n\n\n//# sourceURL=webpack://se_project_todo-app/./pages/index.js?\n}");

/***/ },

/***/ "./utils/constants.js"
/*!****************************!*\
  !*** ./utils/constants.js ***!
  \****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   initialTodos: () => (/* binding */ initialTodos),\n/* harmony export */   validationConfig: () => (/* binding */ validationConfig)\n/* harmony export */ });\nconst initialTodos = [\n  {\n    id: \"7cec7373-681b-49d9-b065-021d61a69d03\",\n    name: \"Read the sprint's theory\",\n    completed: true,\n    date: new Date(),\n  },\n  {\n    id: \"a7bfd5ef-37cc-4fa6-89f2-cac098a8aeba\",\n    name: \"Read project instructions\",\n    completed: false,\n    date: new Date(),\n  },\n  {\n    id: \"aa486839-63ab-437f-b8a2-29ab217dff4f\",\n    name: \"Complete project\",\n    completed: false,\n    date: new Date(),\n  },\n];\n\nconst validationConfig = {\n  formSelector: \".popup__form\",\n  inputSelector: \".popup__input\",\n  submitButtonSelector: \".popup__button\",\n  errorClass: \"popup__error_visible\",\n  inputErrorClass: \"popup__input_type_error\",\n  inactiveButtonClass: \"button_disabled\",\n};\n\n\n\n\n//# sourceURL=webpack://se_project_todo-app/./utils/constants.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./pages/index.js");
/******/ 	
/******/ })()
;