// modules/appointments.js
async function loadAppointments() {
    try {
        const appointments = await apiGetAppointments();
        const tbody = document.getElementById('appointmentTable');
        tbody.innerHTML = '';
        if (appointments.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#666;">No appointments scheduled.</td></tr>';
            return;
        }
        appointments.forEach(a => {
            tbody.insertAdjacentHTML('beforeend', `
                <tr>
                    <td>${a.appointmentID}</td>
                    <td>${a.patient}</td>
                    <td>${a.doctor}</td>
                    <td>${a.date}</td>
                    <td>${a.purpose}</td>
                    <td><button class="delete-btn" onclick="deleteAppointment('${a._id}')">Delete</button></td>
                </tr>`);
        });
    } catch (err) { console.error('Could not load appointments:', err); }
}

async function deleteAppointment(id) {
    if (!confirm('Delete this appointment?')) return;
    await apiDeleteAppointment(id);
    loadAppointments();
    loadDashboardCounts();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('appointmentForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        await apiCreateAppointment({
            patient: document.getElementById('appointmentPatient').value,
            doctor:  document.getElementById('appointmentDoctor').value,
            date:    document.getElementById('appointmentDate').value,
            purpose: document.getElementById('appointmentPurpose').value,
        });
        this.reset();
        closeModal('appointmentModal');
        loadAppointments();
        loadDashboardCounts();
    });
});