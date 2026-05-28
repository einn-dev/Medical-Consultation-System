// modules/patients.js
async function loadPatients() {
    try {
        const patients = await apiGetPatients();
        const tbody = document.getElementById('patientTable');
        tbody.innerHTML = '';
        if (patients.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#666;">No patient records found.</td></tr>';
            return;
        }
        patients.forEach(p => {
            tbody.insertAdjacentHTML('beforeend', `
                <tr>
                    <td>${p.patientID}</td>
                    <td>${p.name}</td>
                    <td>${p.birthdate}</td>
                    <td>${p.gender}</td>
                    <td>${p.contact}</td>
                    <td>${p.address}</td>
                    <td>${p.history || '—'}</td>
                    <td><button class="delete-btn" onclick="deletePatient('${p._id}')">Delete</button></td>
                </tr>`);
        });
    } catch (err) { console.error('Could not load patients:', err); }
}

async function deletePatient(id) {
    if (!confirm('Delete this patient record?')) return;
    await apiDeletePatient(id);
    loadPatients();
    loadDashboardCounts();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('patientForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        await apiCreatePatient({
            name:      document.getElementById('patientName').value,
            birthdate: document.getElementById('patientBirthdate').value,
            gender:    document.getElementById('patientGender').value,
            contact:   document.getElementById('patientContact').value,
            address:   document.getElementById('patientAddress').value,
            history:   document.getElementById('patientHistory').value,
        });
        this.reset();
        closeModal('patientModal');
        loadPatients();
        loadDashboardCounts();
    });
});