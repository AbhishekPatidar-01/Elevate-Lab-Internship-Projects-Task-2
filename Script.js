// Selecting elements
const addBtn = document.getElementById('add-btn');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Event Listener for Add button
addBtn.addEventListener('click', addTask);

// Add task function
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Please enter a task.');
    return;
  }

  const li = document.createElement('li');
  li.className = 'task-item';

  li.innerHTML = `
    <span>${taskText}</span>
    <div class="task-buttons">
      <button class="complete-btn" title="Mark Complete">✔️</button>
      <button class="delete-btn" title="Delete Task">❌</button>
    </div>
  `;

  // Add functionality to complete and delete buttons
  const completeBtn = li.querySelector('.complete-btn');
  const deleteBtn = li.querySelector('.delete-btn');

  completeBtn.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  // Append task to list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = '';
}
