// auth.js — Login, Logout, Role-Based Access Control
// NOTE: const API is declared in api.js — do NOT redeclare here

let currentActiveRole = '';

const rolePermissions = {
    Administrator: ['dashboard','patients','doctors','appointments','consultations','medications','billing','referrals','reports'],
    Doctor:        ['dashboard','patients','appointments','consultations'],
    Receptionist:  ['dashboard','patients','appointments'],
    Cashier:       ['dashboard','billing'],
};

async function login() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const role     = document.getElementById('role').value;

    if (!username || !password || !role) {
        alert('Please fill in all fields.');
        return;
    }

    try {
        const res  = await fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, role }),
        });
        const data = await res.json();

        if (!res.ok) {
            alert(data.error || 'Login failed. Check your credentials.');
            return;
        }

        currentActiveRole = data.role;
        document.getElementById('userDisplayRole').innerText = data.role;
        document.getElementById('loginPage').style.display  = 'none';
        document.getElementById('mainSystem').style.display = 'flex';
        applyRoleSecurity(data.role);
        loadDashboardCounts();

    } catch (err) {
        alert('Cannot connect to server. Make sure the backend is running on port 3000.');
        console.error(err);
    }
}

function logout() {
    alert('Logged Out Successfully!');
    currentActiveRole = '';
    document.getElementById('mainSystem').style.display = 'none';
    document.getElementById('loginPage').style.display  = 'flex';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('role').value     = '';
}

function applyRoleSecurity(role) {
    const allowed = rolePermissions[role] || ['dashboard'];
    document.querySelectorAll('.nav-item').forEach(nav => {
        const key = nav.id.replace('nav-', '');
        nav.style.display = allowed.includes(key) ? 'flex' : 'none';
    });
}

function isAllowed(sectionKey) {
    if (!currentActiveRole) return false;
    return (rolePermissions[currentActiveRole] || []).includes(sectionKey);
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('password').addEventListener('keydown', e => {
        if (e.key === 'Enter') login();
    });
});