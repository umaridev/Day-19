// DOM Selectors
const todoForm = document.querySelector('.todo-form');
const todoInput = document.querySelector('.todo-input');
const todoList = document.querySelector('.todo-list');

// --- EVENT LISTENERS ---
// Load existing todos from LocalStorage when the page loads
document.addEventListener('DOMContentLoaded', getTodos);
// Add a new todo item when the form is submitted
todoForm.addEventListener('submit', addTodo);
// Handle task actions (complete/delete) on the list
todoList.addEventListener('click', handleTaskAction);

// --- FUNCTIONS ---

/**
 * Creates the HTML element for a new task and adds it to the list.
 * @param {object} todo - The task object {text: string, completed: boolean, id: number}
 */
function createTodoElement(todo) {
    // Create the main LI element
    const todoItem = document.createElement('li');
    todoItem.classList.add('todo-item');
    if (todo.completed) {
        todoItem.classList.add('completed');
    }
    todoItem.setAttribute('data-id', todo.id); // Set a unique ID attribute

    // Create the text span
    const taskText = document.createElement('span');
    taskText.innerText = todo.text;
    taskText.classList.add('task-text');
    todoItem.appendChild(taskText);

    // Create Complete Button
    const completeButton = document.createElement('button');
    completeButton.innerHTML = '<i class="fas fa-check"></i>';
    completeButton.classList.add('complete-btn');
    completeButton.setAttribute('aria-label', 'Mark as complete');
    todoItem.appendChild(completeButton);

    // Create Trash Button
    const trashButton = document.createElement('button');
    trashButton.innerHTML = '<i class="fas fa-trash"></i>';
    trashButton.classList.add('trash-btn');
    trashButton.setAttribute('aria-label', 'Delete task');
    todoItem.appendChild(trashButton);

    // Append the final item to the main list
    todoList.appendChild(todoItem);
}

/**
 * Handles adding a new task when the form is submitted.
 * @param {Event} e - The form submit event.
 */
function addTodo(e) {
    e.preventDefault(); // Stop form from submitting and refreshing

    const taskText = todoInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    const newTodo = {
        text: taskText,
        completed: false,
        id: Date.now() // Simple unique ID
    };

    // 1. Create the new list element
    createTodoElement(newTodo);

    // 2. Save to LocalStorage
    saveLocalTodos(newTodo);

    // 3. Reset the input field
    todoInput.value = "";

    // Day 3: Update counters (optional but good practice)
    updateCounters();
}

/**
 * Handles clicks on the complete and delete buttons.
 * @param {Event} e - The click event.
 */
function handleTaskAction(e) {
    const item = e.target;
    const todoItem = item.closest('.todo-item');
    if (!todoItem) return; // Exit if no parent todo item found

    const todoId = parseInt(todoItem.getAttribute('data-id'));

    // DELETE Task
    if (item.classList.contains('trash-btn') || item.parentElement.classList.contains('trash-btn')) {
        // Animation effect (optional)
        todoItem.classList.add('fall');
        // Wait for the animation to complete before removing from DOM and storage
        todoItem.addEventListener('transitionend', () => {
            removeLocalTodos(todoId);
            todoItem.remove();
            updateCounters(); // Day 3: Update counters
        });
    }

    // COMPLETE Task
    if (item.classList.contains('complete-btn') || item.parentElement.classList.contains('complete-btn')) {
        todoItem.classList.toggle('completed');
        updateLocalTodoStatus(todoId);
        updateCounters(); // Day 3: Update counters
    }
}

// --- LOCAL STORAGE FUNCTIONS ---

/**
 * Gets the current todos array from LocalStorage, or initializes an empty array.
 * @returns {Array<object>} The array of todo objects.
 */
function getTodosFromStorage() {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
    }
    return todos;
}

/**
 * Saves a new task object to LocalStorage.
 * @param {object} todo - The task object to save.
 */
function saveLocalTodos(todo) {
    let todos = getTodosFromStorage();
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

/**
 * Loads all tasks from LocalStorage and displays them on the page.
 */
function getTodos() {
    let todos = getTodosFromStorage();

    todos.forEach(todo => {
        createTodoElement(todo);
    });
    
    // Day 3: Update counters after loading
    updateCounters(); 
}

/**
 * Removes a task from LocalStorage by its ID.
 * @param {number} id - The unique ID of the task to remove.
 */
function removeLocalTodos(id) {
    let todos = getTodosFromStorage();
    // Filter out the todo item with the matching ID
    todos = todos.filter(todo => todo.id !== id);
    localStorage.setItem('todos', JSON.stringify(todos));
}

/**
 * Toggles the 'completed' status of a task in LocalStorage by its ID.
 * @param {number} id - The unique ID of the task to update.
 */
function updateLocalTodoStatus(id) {
    let todos = getTodosFromStorage();
    
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex > -1) {
        // Toggle the completed status
        todos[todoIndex].completed = !todos[todoIndex].completed; 
        localStorage.setItem('todos', JSON.stringify(todos));
    }
}


// Day 3: Placeholder for updateCounters and filterTodo functions
// These will be fully implemented in Day 3
function updateCounters() { /* Day 3 Implementation */ }
function filterTodo() { /* Day 3 Implementation */ }
// DOM Selectors (add this at the top of app.js)
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

// EVENT LISTENERS (add this to the event listeners section in app.js)
themeToggle.addEventListener('click', toggleTheme);

// Load theme preference
document.addEventListener('DOMContentLoaded', () => {
    // Load todos first, then theme
    getTodos(); 
    loadTheme();
});


// --- THEME TOGGLE FUNCTIONS (Full Implementation) ---

function toggleTheme() {
    body.classList.toggle('dark-mode');
    
    // Update button icon
    if (body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>'; // Change to Moon icon for light mode switch
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // Change to Sun icon for dark mode switch
        localStorage.setItem('theme', 'light');
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}