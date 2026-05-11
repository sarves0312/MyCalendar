const monthSelect = document.getElementById('monthSelect');
const yearSelect = document.getElementById('yearSelect');
const datesContainer = document.getElementById('datesContainer');
const modal = document.getElementById('todoModal');
const closeBtn = document.querySelector('.close');
const addBtn = document.getElementById('addBtn');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const modalTitle = document.getElementById('modalDateTitle');

let currentActiveKey = ""; 

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function init() {
    // Fill Month dropdown
    months.forEach((m, i) => monthSelect.add(new Option(m, i)));
    
    // Fill Year dropdown
    const curYear = new Date().getFullYear();
    for (let i = curYear - 10; i <= curYear + 10; i++) {
        yearSelect.add(new Option(i, i));
    }
    
    monthSelect.value = new Date().getMonth();
    yearSelect.value = curYear;
    
    renderCalendar();
}

function renderCalendar() {
    datesContainer.innerHTML = "";
    const m = parseInt(monthSelect.value);
    const y = parseInt(yearSelect.value);

    const firstDay = new Date(y, m, 1).getDay();
    const totalDays = new Date(y, m + 1, 0).getDate();

    // Create Empty Space for the first week
    for (let i = 0; i < firstDay; i++) {
        const div = document.createElement("div");
        div.classList.add("date-box", "empty-box");
        datesContainer.appendChild(div);
    }

    // Create the Date Boxes
    for (let d = 1; d <= totalDays; d++) {
        const div = document.createElement("div");
        div.classList.add("date-box");
        div.innerText = d;
        
        // Highlight today
        if(d === new Date().getDate() && m === new Date().getMonth() && y === new Date().getFullYear()) {
            div.classList.add("today");
        }

        div.onclick = () => openTodo(y, m, d);
        datesContainer.appendChild(div);
    }
}

function openTodo(y, m, d) {
    currentActiveKey = `tasks-${y}-${m}-${d}`; 
    modalTitle.innerText = `Tasks for ${months[m]} ${d}, ${y}`;
    loadTasks();
    modal.style.display = "block";
}

function loadTasks() {
    todoList.innerHTML = "";
    const tasks = JSON.parse(localStorage.getItem(currentActiveKey)) || [];
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${task}</span> <button class="del-btn" onclick="deleteTask(${index})">Delete</button>`;
        todoList.appendChild(li);
    });
}

addBtn.onclick = () => {
    const text = todoInput.value.trim();
    if (!text) return;
    const tasks = JSON.parse(localStorage.getItem(currentActiveKey)) || [];
    tasks.push(text);
    localStorage.setItem(currentActiveKey, JSON.stringify(tasks));
    todoInput.value = "";
    loadTasks();
};

window.deleteTask = (index) => {
    const tasks = JSON.parse(localStorage.getItem(currentActiveKey));
    tasks.splice(index, 1);
    localStorage.setItem(currentActiveKey, JSON.stringify(tasks));
    loadTasks();
};

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };

monthSelect.onchange = renderCalendar;
yearSelect.onchange = renderCalendar;

init();