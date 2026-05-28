// ui.js — Tab Switching, Modal Control, Dashboard Counts

function openModal(id)  { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

function switchTab(sectionKey, clickedElement) {
    if (!isAllowed(sectionKey)) {
        alert('Access Denied: Your role does not have permission for this section.');
        return;
    }
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    clickedElement.classList.add('active');
    document.getElementById('pageTitle').innerText = clickedElement.innerText.trim();
    document.querySelectorAll('.app-section').forEach(sec => sec.classList.remove('active-section'));
    document.getElementById(sectionKey + 'Section').classList.add('active-section');

    const loaders = {
        dashboard:     loadDashboardCounts,
        patients:      loadPatients,
        doctors:       loadDoctors,
        appointments:  loadAppointments,
        consultations: loadConsultations,
        billing:       loadBilling,
    };
    if (loaders[sectionKey]) loaders[sectionKey]();
}

async function loadDashboardCounts() {
    try {
        const counts = await apiGetDashboardCounts();
        document.getElementById('patientCount').innerText      = counts.patients;
        document.getElementById('doctorCount').innerText       = counts.doctors;
        document.getElementById('appointmentCount').innerText  = counts.appointments;
        document.getElementById('consultationCount').innerText = counts.consultations;
    } catch (err) {
        console.error('Could not load dashboard counts:', err);
    }
}