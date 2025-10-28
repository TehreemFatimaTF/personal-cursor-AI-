document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');

    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    function addTodo() {
        const taskText = todoInput.value.trim();

        if (taskText !== '') {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${taskText}</span>
                <button>Delete</button>
            `;
            todoList.appendChild(listItem);
            todoInput.value = '';

            listItem.querySelector('span').addEventListener('click', () => {
                listItem.classList.toggle('completed');
            });

            listItem.querySelector('button').addEventListener('click', () => {
                todoList.removeChild(listItem);
            });
        }
    }
});