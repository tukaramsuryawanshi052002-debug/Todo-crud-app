
const cl = console.log;

const todoList = document.getElementById('todoList');
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');
const editIdControl = document.getElementById('editId');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

let todoArr = [
    { todoId: 'asdf123-123AS-21asd3', todoItem: 'CSS' },
    { todoId: 'sdfg-123AS-21asd3', todoItem: 'JS and ES6' },
    { todoId: 'zasasd23-123AS-21asd3', todoItem: 'FLEX' }
];  

const uuid = () => {
    return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
};

function templating(arr) {
    let result = '';

    arr.forEach(obj => {
        result += `
        <li class="list-group-item d-flex justify-content-between align-items-center" id="${obj.todoId}">
            <strong>${obj.todoItem}</strong>
            <div>
                <i class="fa-solid fa-pen-to-square fa-2x text-primary mr-2" role="button" onclick="onEdit(this)"></i>
                <i class="fa-solid fa-trash fa-2x text-danger" role="button" onclick="onRemove(this)"></i>
            </div>
        </li>`;
    });

    todoList.innerHTML = result;
}

templating(todoArr);

function onTodoSubmit(eve) {
    eve.preventDefault();

    const inputValue = todoItemControl.value.trim();

    if (!inputValue) {
        Swal.fire({ title: 'Please enter a todo item!', icon: 'warning', timer: 2000 });
        return;
    }

    const currentEditId = editIdControl.value;

    if (currentEditId) {
        let getIndex = todoArr.findIndex(todo => todo.todoId === currentEditId);
        todoArr[getIndex].todoItem = inputValue;

        let li = document.getElementById(currentEditId);
        li.querySelector('strong').textContent = inputValue;
        li.classList.remove('editing');

        resetFormToAddMode();

        Swal.fire({
            title: `Todo updated to "${inputValue}" successfully!`,
            timer: 3000,
            icon: 'success'
        });

    } else {
        let newTodo = {
            todoItem: inputValue,
            todoId: uuid()
        };

        todoArr.push(newTodo);

        let li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.id = newTodo.todoId;

        li.innerHTML = `
            <strong>${newTodo.todoItem}</strong>
            <div>
                <i class="fa-solid fa-pen-to-square fa-2x text-primary mr-2" role="button" onclick="onEdit(this)"></i>
                <i class="fa-solid fa-trash fa-2x text-danger" role="button" onclick="onRemove(this)"></i>
            </div>`;

        todoList.append(li);

        Swal.fire({
            title: `New Todo "${newTodo.todoItem}" added successfully!`,
            timer: 3000,
            icon: 'success'
        });
    }

    todoForm.reset();
}

todoForm.addEventListener('submit', onTodoSubmit);

function onRemove(ele) {
    let REMOVE_ID = ele.closest('li').id;
    let getTodo = todoArr.find(todo => todo.todoId === REMOVE_ID);

    Swal.fire({
        title: 'Are you sure?',
        text: `Do you want to delete "${getTodo.todoItem}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, Delete it!'
    }).then(result => {
        if (result.isConfirmed) {
            let getIndex = todoArr.findIndex(todo => todo.todoId === REMOVE_ID);
            let removedTodo = todoArr.splice(getIndex, 1);

            ele.closest('li').remove();

            if (editIdControl.value === REMOVE_ID) {
                resetFormToAddMode();
            }

            Swal.fire({
                title: `Todo "${removedTodo[0].todoItem}" removed successfully!`,
                timer: 3000,
                icon: 'success'
            });
        }
    });
}

function onEdit(ele) {
    document.querySelectorAll('.list-group-item.editing')
        .forEach(li => li.classList.remove('editing'));

    let EDIT_ID = ele.closest('li').id;
    let getTodo = todoArr.find(todo => todo.todoId === EDIT_ID);

    todoItemControl.value = getTodo.todoItem;
    editIdControl.value = EDIT_ID;

    submitBtn.textContent = 'Update Todo';
    submitBtn.classList.replace('btn-primary', 'btn-warning');
    cancelBtn.classList.remove('d-none');

    document.querySelector('.card').classList.add('edit-mode');
    ele.closest('li').classList.add('editing');

    todoItemControl.focus();
}

function onCancelEdit() {
    document.querySelectorAll('.list-group-item.editing')
        .forEach(li => li.classList.remove('editing'));

    resetFormToAddMode();
}

function resetFormToAddMode() {
    todoForm.reset();
    editIdControl.value = '';
    submitBtn.textContent = 'Add Todo';
    submitBtn.classList.replace('btn-warning', 'btn-primary');
    cancelBtn.classList.add('d-none');
    document.querySelector('.card').classList.remove('edit-mode');
}