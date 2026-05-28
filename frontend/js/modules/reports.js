// modules/reports.js
async function generateReport() {
    try {
        const counts = await apiGetDashboardCounts();
        alert(
            '=============================\n' +
            '    SYSTEM ANALYTICS REPORT  \n' +
            '=============================\n' +
            'Total Patients     : ' + counts.patients      + '\n' +
            'Total Doctors      : ' + counts.doctors       + '\n' +
            'Appointments       : ' + counts.appointments  + '\n' +
            'Consultations      : ' + counts.consultations + '\n' +
            '============================='
        );
    } catch (err) { console.error('Could not generate report:', err); }
}