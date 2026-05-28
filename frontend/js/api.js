// api.js — All fetch() calls to the backend
const API = 'http://localhost:3000/api';

// AUTH
async function apiLogin(username, password, role) {
    const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role }),
    });
    return res.json();
}

// PATIENTS
async function apiGetPatients() {
    return fetch(`${API}/patients`).then(r => r.json());
}
async function apiCreatePatient(data) {
    return fetch(`${API}/patients`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(r => r.json());
}
async function apiDeletePatient(id) {
    await fetch(`${API}/patients/${id}`, { method: 'DELETE' });
}

// DOCTORS
async function apiGetDoctors() {
    return fetch(`${API}/doctors`).then(r => r.json());
}
async function apiCreateDoctor(data) {
    return fetch(`${API}/doctors`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(r => r.json());
}
async function apiDeleteDoctor(id) {
    await fetch(`${API}/doctors/${id}`, { method: 'DELETE' });
}

// APPOINTMENTS
async function apiGetAppointments() {
    return fetch(`${API}/appointments`).then(r => r.json());
}
async function apiCreateAppointment(data) {
    return fetch(`${API}/appointments`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(r => r.json());
}
async function apiDeleteAppointment(id) {
    await fetch(`${API}/appointments/${id}`, { method: 'DELETE' });
}

// CONSULTATIONS
async function apiGetConsultations() {
    return fetch(`${API}/consultations`).then(r => r.json());
}
async function apiCreateConsultation(data) {
    return fetch(`${API}/consultations`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(r => r.json());
}
async function apiDeleteConsultation(id) {
    await fetch(`${API}/consultations/${id}`, { method: 'DELETE' });
}

// BILLING
async function apiGetBilling() {
    return fetch(`${API}/billing`).then(r => r.json());
}
async function apiCreateManualBill(data) {
    return fetch(`${API}/billing`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(r => r.json());
}
async function apiMarkAsPaid(id) {
    return fetch(`${API}/billing/${id}/pay`, { method: 'PATCH' }).then(r => r.json());
}
async function apiSearchBilling(name) {
    return fetch(`${API}/billing/search?name=${encodeURIComponent(name)}`).then(r => r.json());
}

// DASHBOARD COUNTS
async function apiGetDashboardCounts() {
    const [p, d, a, c] = await Promise.all([
        fetch(`${API}/patients/count`).then(r => r.json()),
        fetch(`${API}/doctors/count`).then(r => r.json()),
        fetch(`${API}/appointments/count`).then(r => r.json()),
        fetch(`${API}/consultations/count`).then(r => r.json()),
    ]);
    return { patients: p.count, doctors: d.count, appointments: a.count, consultations: c.count };
}