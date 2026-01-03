// POINNET - Main JavaScript File
// One-Stop Digital Hub Solution

// Global Variables
let currentUser = {
    id: 1,
    name: 'Rizal Muhammad',
    email: 'rizal.muhammad@email.com',
    balance: 150000,
    isLoggedIn: true
};

let orders = [];
let chatMessages = [];
let currentOrder = null;

// Food Data
const foodData = [
    {
        id: 1,
        name: 'Mie Instan + Telur',
        price: 12000,
        category: 'food',
        image: './resources/mie-instan.png',
        description: 'Mie instan dengan telur goreng'
    },
    {
        id: 2,
        name: 'Kentang Goreng',
        price: 15000,
        category: 'snack',
        image: './resources/kentang-goreng.png',
        description: 'Kentang goreng crispy'
    },
    {
        id: 3,
        name: 'Es Teh Manis',
        price: 5000,
        category: 'drink',
        image: './resources/es-teh.png',
        description: 'Es teh manis segar'
    },
    {
        id: 4,
        name: 'Burger Keju',
        price: 25000,
        category: 'food',
        image: './resources/burger.png',
        description: 'Burger dengan keju leleh'
    },
    {
        id: 5,
        name: 'Nasi Goreng',
        price: 18000,
        category: 'food',
        image: './resources/mie-instan.png',
        description: 'Nasi goreng spesial'
    },
    {
        id: 6,
        name: 'Soft Drink',
        price: 8000,
        category: 'drink',
        image: './resources/es-teh.png',
        description: 'Soft drink dingin'
    },
    {
        id: 7,
        name: 'Roti Bakar',
        price: 10000,
        category: 'snack',
        image: './resources/kentang-goreng.png',
        description: 'Roti bakar dengan topping'
    },
    {
        id: 8,
        name: 'Indomie Goreng',
        price: 10000,
        category: 'food',
        image: './resources/mie-instan.png',
        description: 'Indomie goreng original'
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load data from localStorage
    loadUserData();
    loadOrders();
    
    // Initialize sections
    if (document.getElementById('foodGrid')) {
        renderFoodGrid();
        renderRecentOrders();
        renderTransactions();
    }
    
    // Update user info
    updateUserInfo();
    
    // Initialize chat
    initializeChat();
}

// Navigation Functions
function goToApp() {
    window.location.href = 'app.html';
}

function scrollToFeatures() {
    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
}

function showSection(sectionName) {
    // Hide all sections
    const sections = ['dashboard', 'billing', 'food', 'chat', 'profile'];
    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) element.classList.add('hidden');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(sectionName);
    if (selectedSection) selectedSection.classList.remove('hidden');
    
    // Update navigation
    updateNavigation(sectionName);
}

function updateNavigation(activeSection) {
    const navItems = ['dashboard', 'billing', 'food', 'chat'];
    
    navItems.forEach(item => {
        const navElement = document.getElementById(`nav-${item}`);
        if (navElement) {
            if (item === activeSection) {
                navElement.classList.remove('inactive-tab');
                navElement.classList.add('active-tab');
            } else {
                navElement.classList.remove('active-tab');
                navElement.classList.add('inactive-tab');
            }
        }
    });
}

// User Functions
function loadUserData() {
    const userData = localStorage.getItem('poinnet_user');
    if (userData) {
        currentUser = JSON.parse(userData);
    }
}

function saveUserData() {
    localStorage.setItem('poinnet_user', JSON.stringify(currentUser));
}

function updateUserInfo() {
    const nameElements = document.querySelectorAll('#userName');
    const balanceElements = document.querySelectorAll('#userBalance');
    
    nameElements.forEach(el => el.textContent = currentUser.name);
    balanceElements.forEach(el => el.textContent = `Rp ${currentUser.balance.toLocaleString()}`);
}

// Billing Functions
function selectBilling(type, hours, price) {
    currentOrder = {
        id: Date.now(),
        type: 'billing',
        item: `${type === 'regular' ? 'Paket Regular' : 'Paket VIP'} - ${hours} Jam`,
        price: price,
        hours: hours,
        pcType: type,
        status: 'pending',
        timestamp: new Date()
    };
    
    showPaymentModal(price);
}

// Food Functions
function renderFoodGrid() {
    const foodGrid = document.getElementById('foodGrid');
    if (!foodGrid) return;
    
    foodGrid.innerHTML = '';
    
    foodData.forEach(food => {
        const foodCard = document.createElement('div');
        foodCard.className = 'bg-slate-800 rounded-xl overflow-hidden card-hover border border-slate-700';
        foodCard.setAttribute('data-category', food.category);
        
        foodCard.innerHTML = `
            <div class="aspect-square bg-slate-700">
                <img src="${food.image}" alt="${food.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-4">
                <h3 class="font-semibold text-white mb-1">${food.name}</h3>
                <p class="text-xs text-slate-400 mb-3">${food.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-amber-500 font-bold">Rp ${food.price.toLocaleString()}</span>
                    <button onclick="addToCart(${food.id})" class="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors">
                        Pesan
                    </button>
                </div>
            </div>
        `;
        
        foodGrid.appendChild(foodCard);
    });
}

function filterFood(category) {
    const foodCards = document.querySelectorAll('[data-category]');
    const categoryButtons = document.querySelectorAll('[id^="cat-"]');
    
    // Update button styles
    categoryButtons.forEach(btn => {
        btn.classList.remove('bg-amber-500', 'text-white');
        btn.classList.add('bg-slate-700', 'text-slate-300');
    });
    
    const activeButton = document.getElementById(`cat-${category}`);
    if (activeButton) {
        activeButton.classList.remove('bg-slate-700', 'text-slate-300');
        activeButton.classList.add('bg-amber-500', 'text-white');
    }
    
    // Filter food cards
    foodCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function addToCart(foodId) {
    const food = foodData.find(f => f.id === foodId);
    if (!food) return;
    
    currentOrder = {
        id: Date.now(),
        type: 'food',
        item: food.name,
        price: food.price,
        foodId: food.id,
        status: 'pending',
        timestamp: new Date()
    };
    
    showPaymentModal(food.price);
}

// Chat Functions
function initializeChat() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatMessages) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'flex items-start space-x-3 mb-4 justify-end';
    userMessage.innerHTML = `
        <div>
            <div class="bg-amber-500 rounded-xl px-4 py-3 text-white">
                <p>${message}</p>
            </div>
            <div class="text-xs text-slate-400 mt-1 text-right">Anda • ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
        <div class="w-8 h-8 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span class="text-white font-bold text-xs">RM</span>
        </div>
    `;
    chatMessages.appendChild(userMessage);
    
    // Clear input
    chatInput.value = '';
    
    // Simulate operator response
    setTimeout(() => {
        const operatorMessage = document.createElement('div');
        operatorMessage.className = 'flex items-start space-x-3 mb-4';
        operatorMessage.innerHTML = `
            <div class="w-8 h-8 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-white font-bold text-xs">OP</span>
            </div>
            <div>
                <div class="bg-slate-700 rounded-xl px-4 py-3 text-white">
                    <p>Terima kasih! Pesan Anda sudah diterima. Bagaimana saya bisa membantu?</p>
                </div>
                <div class="text-xs text-slate-400 mt-1">Operator • ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
        `;
        chatMessages.appendChild(operatorMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1500);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Profile Functions
function showProfileTab(tabName) {
    // Hide all profile content
    const contents = document.querySelectorAll('.profile-content');
    contents.forEach(content => content.classList.add('hidden'));
    
    // Show selected content
    const selectedContent = document.getElementById(`${tabName}-content`);
    if (selectedContent) selectedContent.classList.remove('hidden');
    
    // Update tab styles
    const tabs = document.querySelectorAll('.profile-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active', 'border-amber-500', 'text-amber-500');
        tab.classList.add('inactive', 'border-transparent', 'text-slate-400');
    });
    
    const activeTab = document.getElementById(`tab-${tabName}`);
    if (activeTab) {
        activeTab.classList.remove('inactive', 'border-transparent', 'text-slate-400');
        activeTab.classList.add('active', 'border-amber-500', 'text-amber-500');
    }
}

// Order Functions
function loadOrders() {
    const ordersData = localStorage.getItem('poinnet_orders');
    if (ordersData) {
        orders = JSON.parse(ordersData);
    } else {
        // Create sample orders
        orders = [
            {
                id: 1,
                type: 'billing',
                item: 'Paket VIP - 3 Jam',
                price: 35000,
                status: 'success',
                timestamp: new Date(Date.now() - 86400000)
            },
            {
                id: 2,
                type: 'food',
                item: 'Mie Instan + Telur',
                price: 12000,
                status: 'success',
                timestamp: new Date(Date.now() - 172800000)
            },
            {
                id: 3,
                type: 'billing',
                item: 'Paket Regular - 2 Jam',
                price: 15000,
                status: 'success',
                timestamp: new Date(Date.now() - 259200000)
            }
        ];
        saveOrders();
    }
}

function saveOrders() {
    localStorage.setItem('poinnet_orders', JSON.stringify(orders));
}

function addOrder(order) {
    orders.unshift(order);
    saveOrders();
    renderRecentOrders();
    renderTransactions();
}

function renderRecentOrders() {
    const recentOrdersElement = document.getElementById('recentOrders');
    if (!recentOrdersElement) return;
    
    const recentOrders = orders.slice(0, 3);
    
    if (recentOrders.length === 0) {
        recentOrdersElement.innerHTML = `
            <div class="text-center py-8">
                <p class="text-slate-400">Belum ada pesanan</p>
            </div>
        `;
        return;
    }
    
    recentOrdersElement.innerHTML = recentOrders.map(order => `
        <div class="flex items-center justify-between p-4 bg-slate-700/50 rounded-xl">
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 ${order.type === 'billing' ? 'bg-amber-500' : 'bg-blue-500'} rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        ${order.type === 'billing' ? 
                            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>' :
                            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v5a2 2 0 01-2 2H9a2 2 0 01-2-2v-5m6-5V6a2 2 0 00-2-2H9a2 2 0 00-2 2v2"></path>'
                        }
                    </svg>
                </div>
                <div>
                    <div class="font-semibold text-white">${order.item}</div>
                    <div class="text-sm text-slate-400">${order.timestamp.toLocaleDateString('id-ID')}</div>
                </div>
            </div>
            <div class="text-right">
                <div class="font-bold text-amber-500">Rp ${order.price.toLocaleString()}</div>
                <div class="text-xs ${order.status === 'success' ? 'text-green-400' : 'text-yellow-400'}">${order.status === 'success' ? '✓ Berhasil' : '⏳ Diproses'}</div>
            </div>
        </div>
    `).join('');
}

function renderTransactions() {
    const transactionsList = document.getElementById('transactionsList');
    if (!transactionsList) return;
    
    if (orders.length === 0) {
        transactionsList.innerHTML = `
            <div class="text-center py-8">
                <p class="text-slate-400">Belum ada transaksi</p>
            </div>
        `;
        return;
    }
    
    transactionsList.innerHTML = orders.map(order => `
        <div class="border border-slate-700 rounded-xl p-4">
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 ${order.type === 'billing' ? 'bg-amber-500' : 'bg-blue-500'} rounded-lg flex items-center justify-center">
                        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            ${order.type === 'billing' ? 
                                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>' :
                                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v5a2 2 0 01-2 2H9a2 2 0 01-2-2v-5m6-5V6a2 2 0 00-2-2H9a2 2 0 00-2 2v2"></path>'
                            }
                        </svg>
                    </div>
                    <div>
                        <div class="font-semibold text-white">${order.item}</div>
                        <div class="text-sm text-slate-400">${order.timestamp.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                    </div>
                </div>
                <div class="text-right">
                    <div class="font-bold text-amber-500">Rp ${order.price.toLocaleString()}</div>
                    <div class="text-xs ${order.status === 'success' ? 'text-green-400' : 'text-yellow-400'}">${order.status === 'success' ? '✓ Berhasil' : '⏳ Diproses'}</div>
                </div>
            </div>
            <div class="text-xs text-slate-500">
                ID Transaksi: #${order.id.toString().padStart(6, '0')}
            </div>
        </div>
    `).join('');
}

// Payment Functions
function showPaymentModal(amount) {
    const modal = document.getElementById('paymentModal');
    const totalPayment = document.getElementById('totalPayment');
    
    if (modal && totalPayment) {
        totalPayment.textContent = `Rp ${amount.toLocaleString()}`;
        modal.classList.remove('hidden');
    }
}

function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.classList.add('hidden');
    }
    currentOrder = null;
}

function confirmPayment() {
    if (currentOrder) {
        currentOrder.status = 'success';
        addOrder(currentOrder);
        
        // Update user balance (simulate)
        currentUser.balance -= currentOrder.price;
        updateUserInfo();
        saveUserData();
        
        // Show success message
        alert('Pembayaran berhasil! Pesanan Anda sedang diproses.');
        
        closePaymentModal();
        
        // Redirect to dashboard
        showSection('dashboard');
    }
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('dashboard')) {
        showSection('dashboard');
    }
});