// Application State
const appState = {
    currentUser: null,
    currentPage: 'login',
    vehicles: [
        {
            id: 'VH-001',
            model: 'Ford Transit',
            year: 2022,
            status: 'active',
            driver: 'John Doe',
            location: 'Downtown',
            fuel: '85%',
            mileage: '45,230 km',
            lastMaintenance: '2024-01-15'
        },
        {
            id: 'VH-002',
            model: 'Mercedes Sprinter',
            year: 2021,
            status: 'idle',
            driver: 'Jane Smith',
            location: 'Garage',
            fuel: '92%',
            mileage: '38,765 km',
            lastMaintenance: '2024-02-10'
        },
        {
            id: 'VH-003',
            model: 'Volkswagen Crafter',
            year: 2023,
            status: 'active',
            driver: 'Mike Johnson',
            location: 'Airport Route',
            fuel: '67%',
            mileage: '22,180 km',
            lastMaintenance: '2024-01-28'
        },
        {
            id: 'VH-004',
            model: 'Iveco Daily',
            year: 2020,
            status: 'maintenance',
            driver: 'Sarah Wilson',
            location: 'Service Center',
            fuel: '15%',
            mileage: '78,450 km',
            lastMaintenance: '2023-12-05'
        },
        {
            id: 'VH-005',
            model: 'Ford Transit',
            year: 2022,
            status: 'active',
            driver: 'David Brown',
            location: 'Mall District',
            fuel: '78%',
            mileage: '33,920 km',
            lastMaintenance: '2024-02-20'
        },
        {
            id: 'VH-006',
            model: 'Mercedes Sprinter',
            year: 2021,
            status: 'idle',
            driver: 'Lisa Davis',
            location: 'Garage',
            fuel: '100%',
            mileage: '41,330 km',
            lastMaintenance: '2024-01-12'
        },
        {
            id: 'VH-007',
            model: 'Renault Master',
            year: 2023,
            status: 'active',
            driver: 'Tom Miller',
            location: 'Business Center',
            fuel: '55%',
            mileage: '18,750 km',
            lastMaintenance: '2024-02-15'
        },
        {
            id: 'VH-008',
            model: 'Fiat Ducato',
            year: 2020,
            status: 'maintenance',
            driver: 'Emma Thompson',
            location: 'Service Center',
            fuel: '30%',
            mileage: '89,220 km',
            lastMaintenance: '2023-11-18'
        }
    ],
    scheduledTrips: [
        {
            vehicleId: 'VH-001',
            route: 'Downtown → Airport',
            startTime: '08:00',
            endTime: '10:00',
            status: 'active'
        },
        {
            vehicleId: 'VH-003',
            route: 'Mall → Hotel District',
            startTime: '10:30',
            endTime: '12:30',
            status: 'scheduled'
        },
        {
            vehicleId: 'VH-005',
            route: 'Airport → Business Center',
            startTime: '14:00',
            endTime: '16:00',
            status: 'scheduled'
        }
    ]
};

// Utility Functions
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function updateDateTime() {
    const now = new Date();
    const dateTimeElement = document.getElementById('currentDateTime');
    if (dateTimeElement) {
        dateTimeElement.textContent = `${formatDate(now)} - ${formatTime(now)}`;
    }
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
        appState.currentPage = pageId;
    }
    
    // Update navigation
    updateNavigation(pageId);
    
    // Initialize page-specific content
    initializePage(pageId);
}

function updateNavigation(activePageId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === activePageId) {
            link.classList.add('active');
        }
    });
}

function initializePage(pageId) {
    switch (pageId) {
        case 'dashboard':
            updateDateTime();
            setInterval(updateDateTime, 60000); // Update every minute
            break;
        case 'vehicles':
            renderVehicles();
            break;
        case 'schedule':
            renderSchedule();
            break;
        case 'reports':
            renderReports();
            break;
    }
}

// Authentication
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple demo authentication
    if (username === 'admin' && password === 'demo123') {
        appState.currentUser = { username: 'admin', role: 'fleet_manager' };
        showPage('dashboard');
    } else {
        alert('Invalid credentials. Use: admin / demo123');
    }
}

function handleLogout() {
    appState.currentUser = null;
    showPage('login');
    // Reset form
    document.getElementById('loginForm').reset();
}

// Vehicle Management
function renderVehicles() {
    const container = document.getElementById('vehiclesGrid');
    if (!container) return;
    
    container.innerHTML = '';
    
    appState.vehicles.forEach(vehicle => {
        const vehicleCard = createVehicleCard(vehicle);
        container.appendChild(vehicleCard);
    });
}

function createVehicleCard(vehicle) {
    const card = document.createElement('div');
    card.className = 'vehicle-card';
    
    const statusClass = `status-${vehicle.status}`;
    const statusText = vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1);
    
    card.innerHTML = `
        <div class="vehicle-header">
            <div class="vehicle-id">${vehicle.id}</div>
            <span class="vehicle-status ${statusClass}">${statusText}</span>
        </div>
        <div class="vehicle-details">
            <div class="vehicle-info">
                <div class="info-item">
                    <span class="info-label">Model</span>
                    <span class="info-value">${vehicle.model} ${vehicle.year}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Driver</span>
                    <span class="info-value">${vehicle.driver}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Location</span>
                    <span class="info-value">${vehicle.location}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Fuel Level</span>
                    <span class="info-value">${vehicle.fuel}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Mileage</span>
                    <span class="info-value">${vehicle.mileage}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Last Service</span>
                    <span class="info-value">${vehicle.lastMaintenance}</span>
                </div>
            </div>
            <div class="vehicle-actions">
                <button class="btn-small primary" onclick="viewVehicleDetails('${vehicle.id}')">View Details</button>
                <button class="btn-small" onclick="editVehicle('${vehicle.id}')">Edit</button>
                ${vehicle.status === 'idle' ? '<button class="btn-small" onclick="assignTrip(\'' + vehicle.id + '\')">Assign Trip</button>' : ''}
            </div>
        </div>
    `;
    
    return card;
}

function viewVehicleDetails(vehicleId) {
    const vehicle = appState.vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
        alert(`Vehicle Details for ${vehicle.id}:\n\nModel: ${vehicle.model} ${vehicle.year}\nDriver: ${vehicle.driver}\nStatus: ${vehicle.status}\nLocation: ${vehicle.location}\nFuel: ${vehicle.fuel}\nMileage: ${vehicle.mileage}`);
    }
}

function editVehicle(vehicleId) {
    alert(`Edit functionality for vehicle ${vehicleId} would be implemented here.`);
}

function assignTrip(vehicleId) {
    alert(`Trip assignment for vehicle ${vehicleId} would be implemented here.`);
}

// Schedule Management
function renderSchedule() {
    renderAvailableVehicles();
    renderScheduledTrips();
    
    // Set today's date as default
    const dateInput = document.getElementById('scheduleDate');
    if (dateInput) {
        dateInput.valueAsDate = new Date();
    }
}

function renderAvailableVehicles() {
    const container = document.getElementById('availableVehicles');
    if (!container) return;
    
    container.innerHTML = '';
    
    const availableVehicles = appState.vehicles.filter(v => v.status === 'idle');
    
    availableVehicles.forEach(vehicle => {
        const vehicleElement = document.createElement('div');
        vehicleElement.className = 'available-vehicle';
        vehicleElement.draggable = true;
        vehicleElement.dataset.vehicleId = vehicle.id;
        
        vehicleElement.innerHTML = `
            <div style="font-weight: 600; color: #2563eb; margin-bottom: 0.25rem;">${vehicle.id}</div>
            <div style="font-size: 0.875rem; color: #6b7280;">${vehicle.model}</div>
            <div style="font-size: 0.75rem; color: #9ca3af; margin-top: 0.25rem;">Driver: ${vehicle.driver}</div>
        `;
        
        // Add drag event listeners
        vehicleElement.addEventListener('dragstart', handleDragStart);
        
        container.appendChild(vehicleElement);
    });
}

function renderScheduledTrips() {
    const container = document.getElementById('scheduledTrips');
    if (!container) return;
    
    container.innerHTML = '';
    
    appState.scheduledTrips.forEach((trip, index) => {
        const tripElement = document.createElement('div');
        tripElement.className = 'trip-block';
        tripElement.style.left = getTimePosition(trip.startTime) + 'px';
        tripElement.style.top = (index * 60 + 20) + 'px';
        tripElement.style.width = getTripDuration(trip.startTime, trip.endTime) + 'px';
        
        tripElement.innerHTML = `
            <div style="font-weight: 600; margin-bottom: 0.25rem;">${trip.vehicleId}</div>
            <div style="font-size: 0.7rem;">${trip.route}</div>
            <div style="font-size: 0.7rem; margin-top: 0.25rem;">${trip.startTime} - ${trip.endTime}</div>
        `;
        
        container.appendChild(tripElement);
    });
}

function getTimePosition(timeString) {
    const [hours, minutes] = timeString.split(':').map(Number);
    const timeValue = hours + minutes / 60;
    const startHour = 6; // 6:00 AM start
    const pixelsPerHour = 100; // Approximate pixels per hour
    
    return (timeValue - startHour) * pixelsPerHour;
}

function getTripDuration(startTime, endTime) {
    const [startHours, startMinutes] = startTime.split(':').map(Number);
    const [endHours, endMinutes] = endTime.split(':').map(Number);
    
    const startValue = startHours + startMinutes / 60;
    const endValue = endHours + endMinutes / 60;
    const duration = endValue - startValue;
    
    return duration * 100; // Approximate pixels per hour
}

function handleDragStart(event) {
    event.dataTransfer.setData('text/plain', event.target.dataset.vehicleId);
}

// Reports and Analytics
function renderReports() {
    // Initialize charts
    setTimeout(() => {
        initializeUsageChart();
        initializeFuelChart();
        initializeMaintenanceChart();
        initializePerformanceChart();
    }, 100);
}

function initializeUsageChart() {
    const ctx = document.getElementById('usageChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Hours Used',
                data: [8.5, 9.2, 7.8, 9.5, 8.9, 6.2, 4.5],
                backgroundColor: '#3b82f6',
                borderColor: '#2563eb',
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 12
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function initializeFuelChart() {
    const ctx = document.getElementById('fuelChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Fuel Consumption (L/100km)',
                data: [8.2, 8.7, 8.1, 8.5],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    min: 7.5,
                    max: 9.5
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function initializeMaintenanceChart() {
    const ctx = document.getElementById('maintenanceChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Routine Service', 'Repairs', 'Parts Replacement', 'Emergency'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function initializePerformanceChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Fuel Efficiency', 'On-Time Performance', 'Safety Score', 'Maintenance', 'Driver Satisfaction'],
            datasets: [{
                label: 'Fleet Performance',
                data: [82, 95, 88, 76, 91],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                pointBackgroundColor: '#8b5cf6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Navigation links
    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.dataset.page;
            showPage(pageId);
        });
    });
    
    // Logout buttons
    document.querySelectorAll('.logout').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    });
    
    // Vehicle filter
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            filterVehicles(this.value);
        });
    }
    
    // Initialize first page
    showPage('login');
});

function filterVehicles(status) {
    const vehicleCards = document.querySelectorAll('.vehicle-card');
    
    vehicleCards.forEach(card => {
        const vehicleStatus = card.querySelector('.vehicle-status').textContent.toLowerCase();
        
        if (status === 'all' || vehicleStatus === status) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}