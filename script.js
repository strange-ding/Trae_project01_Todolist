// 任务数据
let tasks = [];

// DOM 元素
const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
const pendingCount = document.getElementById('pending-count');
const completedCount = document.getElementById('completed-count');
const clearCompletedBtn = document.getElementById('clear-completed');
const clearAllBtn = document.getElementById('clear-all');

// 初始化
function init() {
    // 从本地存储加载任务
    loadTasks();
    // 渲染任务列表
    renderTasks();
    // 更新统计信息
    updateStats();
}

// 从本地存储加载任务
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

// 保存任务到本地存储
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// 渲染任务列表
function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        // 显示空状态提示
        const emptyState = document.createElement('li');
        emptyState.className = 'empty-state';
        emptyState.textContent = '还没有任务，开始添加吧！';
        taskList.appendChild(emptyState);
        return;
    }
    
    tasks.forEach((task, index) => {
        const taskItem = document.createElement('li');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''} ${task.priority}`;
        
        taskItem.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
            <span class="task-text">${task.text}</span>
            <button class="edit-btn" data-index="${index}">编辑</button>
            <button class="delete-btn" data-index="${index}">删除</button>
        `;
        
        taskList.appendChild(taskItem);
    });
    
    // 添加事件监听器
    addEventListeners();
}

// 添加事件监听器
function addEventListeners() {
    // 复选框点击事件
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', handleTaskToggle);
    });
    
    // 删除按钮点击事件
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', handleTaskDelete);
    });
    
    // 编辑按钮点击事件
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', handleTaskEdit);
    });
}

// 处理任务状态切换
function handleTaskToggle(e) {
    const index = e.target.dataset.index;
    tasks[index].completed = e.target.checked;
    saveTasks();
    renderTasks();
    updateStats();
}

// 处理任务删除
function handleTaskDelete(e) {
    const index = e.target.dataset.index;
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    updateStats();
}

// 处理任务编辑
function handleTaskEdit(e) {
    const index = e.target.dataset.index;
    const taskItem = e.target.closest('.task-item');
    const task = tasks[index];
    
    // 替换为编辑界面
    taskItem.innerHTML = `
        <input type="text" class="edit-input" value="${task.text}">
        <button class="save-btn" data-index="${index}">保存</button>
        <button class="cancel-btn" data-index="${index}">取消</button>
    `;
    
    // 添加编辑界面的事件监听器
    taskItem.querySelector('.save-btn').addEventListener('click', handleSaveEdit);
    taskItem.querySelector('.cancel-btn').addEventListener('click', () => renderTasks());
    
    // 聚焦到输入框
    taskItem.querySelector('.edit-input').focus();
}

// 处理保存编辑
function handleSaveEdit(e) {
    const index = e.target.dataset.index;
    const newText = e.target.closest('.task-item').querySelector('.edit-input').value.trim();
    
    if (newText) {
        tasks[index].text = newText;
        saveTasks();
    }
    
    renderTasks();
    updateStats();
}

// 添加新任务
function addTask() {
    const taskText = taskInput.value.trim();
    const priority = prioritySelect.value;
    if (taskText) {
        tasks.push({ text: taskText, completed: false, priority: priority });
        taskInput.value = '';
        prioritySelect.value = 'medium'; // 重置为默认值
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// 更新统计信息
function updateStats() {
    const pending = tasks.filter(task => !task.completed).length;
    const completed = tasks.filter(task => task.completed).length;
    
    pendingCount.textContent = `未完成: ${pending}`;
    completedCount.textContent = `已完成: ${completed}`;
}

// 清空已完成任务
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
    updateStats();
}

// 全部清空任务
function clearAll() {
    if (confirm('确定要清空所有任务吗？')) {
        tasks = [];
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// 事件监听器
addTaskBtn.addEventListener('click', addTask);
clearCompletedBtn.addEventListener('click', clearCompleted);
clearAllBtn.addEventListener('click', clearAll);

// 回车键添加任务
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// 初始化应用
init();