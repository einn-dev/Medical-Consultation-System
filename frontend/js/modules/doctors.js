// modules/doctors.js
async function loadDoctors() {
    try {
        const doctors = await apiGetDoctors();
        const tbody = document.getElementById('doctorTable');
        tbody.innerHTML = '';
        if (doctors.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#666;">No doctor records found.</td></tr>';
            return;
        }
        doctors.forEach(d => {
            tbody.insertAdjacentHTML('beforeend', `
                <tr>
                    <td>${d.doctorID}</td>
                    <td>${d.name}</td>
                    <td>${d.specialization}</td>
                    <td>${d.department}</td>
                    <td><button class="delete-btn" onclick="deleteDoctor('${d._id}')">Delete</button></td>
                </tr>`);
        });
    } catch (err) { console.error('Could not load doctors:', err); }
}

async function deleteDoctor(id) {
    if (!confirm('Delete this doctor record?')) return;
    await apiDeleteDoctor(id);
    loadDoctors();
    loadDashboardCounts();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('doctorForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        await apiCreateDoctor({
            name:           document.getElementById('doctorName').value,
            specialization: document.getElementById('doctorSpecialization').value,
            department:     document.getElementById('doctorDepartment').value,
        });
        this.reset();
        closeModal('doctorModal');
        loadDoctors();
        loadDashboardCounts();
    });
});