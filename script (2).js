// Sample Tasks
let tasks = [
    {
        id: 1,
        title: "Categorize 50 product images",
        type: "data",
        reward: 2.50,
        time: "25 min",
        description: "Help us tag and categorize product images for our e-commerce store."
    },
    {
        id: 2,
        title: "Short Survey: Shopping Habits",
        type: "survey",
        reward: 1.20,
        time: "8 min",
        description: "Answer 15 questions about your online shopping experience."
    },
    {
        id: 3,
        title: "Moderate 30 social media posts",
        type: "moderation",
        reward: 3.75,
        time: "35 min",
        description: "Review and flag inappropriate content in user posts."
    },
    {
        id: 4,
        title: "Transcribe 5 short audio clips",
        type: "data",
        reward: 4.00,
        time: "40 min",
        description: "Convert spoken words into accurate text."
    },
    {
        id: 5,
        title: "Customer Feedback Analysis",
        type: "survey",
        reward: 2.80,
        time: "20 min",
        description: "Analyze and summarize customer reviews."
    }
];

let completedTasks = [];
let isWorker = true;

function showSection(section) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    
    if (section === 'marketplace') renderTasks(tasks);
    if (section === 'dashboard') renderDashboard();
}

function renderTasks(taskList) {
    const container = document.getElementById('tasks-list');
    container.innerHTML = '';
    
    taskList.forEach(task => {
        const card = document.createElement('div');
        card.className = 'task-card bg-white rounded-3xl shadow p-6 cursor-pointer';
        card.innerHTML = `
            <div class="flex justify-between">
                <span class="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full">${task.type}</span>
                <span class="font-bold text-xl text-orange-600">$${task.reward}</span>
            </div>
            <h3 class="font-semibold text-lg mt-4 mb-2">${task.title}</h3>
            <p class="text-sm text-gray-500">${task.time}</p>
            <button onclick="viewTask(${task.id}); event.stopImmediatePropagation();" 
                    class="mt-6 w-full bg-orange-50 hover:bg-orange-100 text-orange-700 py-3 rounded-2xl font-medium">
                View Details
            </button>
        `;
        card.onclick = () => viewTask(task.id);
        container.appendChild(card);
    });
}

function filterTasks(type) {
    document.querySelectorAll('#marketplace-section button').forEach(btn => btn.classList.remove('active-filter'));
    
    if (type === 'all') {
        renderTasks(tasks);
    } else {
        const filtered = tasks.filter(t => t.type === type);
        renderTasks(filtered);
    }
}

let currentTask = null;

function viewTask(id) {
    currentTask = tasks.find(t => t.id === id);
    if (!currentTask) return;
    
    document.getElementById('modal-task-title').textContent = currentTask.title;
    document.getElementById('modal-task-reward').textContent = `$${currentTask.reward}`;
    document.getElementById('modal-description').textContent = currentTask.description;
    
    document.getElementById('task-modal').classList.remove('hidden');
    document.getElementById('task-modal').classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('task-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function completeTask() {
    if (!currentTask) return;
    
    completedTasks.unshift({
        ...currentTask,
        completedAt: new Date().toLocaleDateString()
    });
    
    closeModal();
    alert(`✅ Task completed! You earned $${currentTask.reward}`);
    
    // Refresh dashboard if open
    if (!document.getElementById('dashboard-section').classList.contains('hidden')) {
        renderDashboard();
    }
}

function renderDashboard() {
    // Completed Tasks
    const completedContainer = document.getElementById('completed-tasks');
    completedContainer.innerHTML = completedTasks.map(task => `
        <div class="bg-white p-5 rounded-2xl shadow border border-green-100">
            <p class="font-medium">${task.title}</p>
            <div class="flex justify-between mt-3">
                <span class="text-green-600 font-semibold">+$${task.reward}</span>
                <span class="text-xs text-gray-500">${task.completedAt}</span>
            </div>
        </div>
    `).join('');

    // Pending (dummy)
    const pendingContainer = document.getElementById('pending-tasks');
    pendingContainer.innerHTML = `
        <div class="bg-white p-5 rounded-2xl shadow">
            <p class="font-medium">Image Categorization</p>
            <p class="text-amber-600 text-sm mt-1">Pending Approval • $2.50</p>
        </div>
    `;
}

function toggleRole() {
    isWorker = !isWorker;
    const btn = document.getElementById('role-btn');
    btn.textContent = isWorker ? "Switch to Requester" : "Switch to Worker";
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function fakeLogin() {
    alert("✅ Signed in successfully as Worker!");
    closeLoginModal();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
});