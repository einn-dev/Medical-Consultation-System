// modules/consultations.js
async function loadConsultations() {
    try {
        const consultations = await apiGetConsultations();
        const tbody = document.getElementById('consultationTable');
        tbody.innerHTML = '';
        if (consultations.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#666;">No consultation records found.</td></tr>';
            return;
        }
        consultations.forEach(c => {
            tbody.insertAdjacentHTML('beforeend', `
                <tr>
                    <td>${c.consultationID}</td>
                    <td>${c.patientName}</td>
                    <td>${c.diagnosis}</td>
                    <td>${c.prescription}</td>
                    <td>${c.doctor}</td>
                    <td><button class="delete-btn" onclick="deleteConsultation('${c._id}')">Delete</button></td>
                </tr>`);
        });
    } catch (err) { console.error('Could not load consultations:', err); }
}

async function deleteConsultation(id) {
    if (!confirm('Delete this consultation record?')) return;
    await apiDeleteConsultation(id);
    loadConsultations();
    loadDashboardCounts();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('consultationForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        await apiCreateConsultation({
            patientName:  document.getElementById('consultPatientName').value,
            diagnosis:    document.getElementById('diagnosis').value,
            prescription: document.getElementById('prescription').value,
            doctor:       document.getElementById('consultDoctor').value,
            consultFee:   document.getElementById('billConsultFee').value,
            labFee:       document.getElementById('billLabFee').value,
            prescFee:     document.getElementById('billPrescFee').value,
        });
        this.reset();
        closeModal('consultationModal');
        loadConsultations();
        loadBilling();
        loadDashboardCounts();
        alert('Consultation recorded. Invoice transmitted to Billing.');
    });
});