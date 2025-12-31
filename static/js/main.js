document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // Fetch initial data
    fetchTodos();

    // Event Listeners
    addBtn.addEventListener('click', handleAddTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAddTodo();
    });

    // Functions
    async function fetchTodos() {
        try {
            const response = await fetch('/api/todos');
            const todos = await response.json();
            renderTodos(todos);
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    }

    function renderTodos(todos) {
        todoList.innerHTML = '';
        todos.forEach(todo => {
            const li = createTodoElement(todo);
            todoList.appendChild(li);
        });
    }

    function createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.status === 'completed' ? 'completed' : ''}`;
        li.dataset.id = todo.id;

        const contentSpan = document.createElement('span');
        contentSpan.className = 'todo-content';
        contentSpan.textContent = todo.content;
        contentSpan.onclick = () => toggleTodo(todo.id, li);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            deleteTodo(todo.id, li);
        };

        li.appendChild(contentSpan);
        li.appendChild(deleteBtn);
        return li;
    }

    async function handleAddTodo() {
        const content = todoInput.value.trim();
        if (!content) return;

        try {
            const response = await fetch('/api/todos/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content })
            });

            if (response.ok) {
                const newTodo = await response.json();
                const li = createTodoElement(newTodo);
                todoList.prepend(li); // Add to top
                todoInput.value = '';
            }
        } catch (error) {
            console.error('Error adding todo:', error);
        }
    }

    async function toggleTodo(id, liElement) {
        try {
            const response = await fetch(`/api/todos/${id}/toggle`, { method: 'POST' });
            if (response.ok) {
                const updatedTodo = await response.json();
                if (updatedTodo.status === 'completed') {
                    liElement.classList.add('completed');
                } else {
                    liElement.classList.remove('completed');
                }
            }
        } catch (error) {
            console.error('Error toggling todo:', error);
        }
    }

    async function deleteTodo(id, liElement) {
        if (!confirm('你確定要刪除這個項目嗎？')) return;

        try {
            const response = await fetch(`/api/todos/${id}/delete`, { method: 'DELETE' });
            if (response.ok) {
                liElement.style.opacity = '0';
                liElement.style.transform = 'translateX(20px)';
                setTimeout(() => liElement.remove(), 300);
            }
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    }
});