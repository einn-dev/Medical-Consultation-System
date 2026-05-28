// modules/billing.js
async function loadBilling() {
    try {
        const bills = await apiGetBilling();
        renderBillingTable(bills);
    } catch (err) { console.error('Could not load billing:', err); }
}

function renderBillingTable(bills) {
    const tbody = document.getElementById('billingTable');
    tbody.innerHTML = '';
    if (bills.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#666;">No billing records found.</td></tr>';
        return;
    }
    bills.forEach(b => {
        const isPaid = b.status === 'Paid';
        tbody.insertAdjacentHTML('beforeend', `
            <tr>
                <td>${b.billingCode}</td>
                <td>${b.patientName}</td>
                <td>₱${b.consultFee.toFixed(2)}</td>
                <td>₱${b.labFee.toFixed(2)}</td>
                <td>₱${b.prescFee.toFixed(2)}</td>
                <td style="font-weight:bold;color:#0f8b5f;">₱${b.grandTotal.toFixed(2)}</td>
                <td><span class="badge ${isPaid ? 'badge-paid' : 'badge-unpaid'}">${b.status}</span></td>
                <td>
                    <button class="payment-btn"
                        ${isPaid ? 'disabled style="background:#6c757d;cursor:not-allowed;"' : ''}
                        onclick="markAsPaid('${b._id}', '${b.billingCode}', ${b.grandTotal})">
                        ${isPaid ? 'Settled' : 'Mark as Paid'}
                    </button>
                </td>
            </tr>`);
    });
}

async function markAsPaid(mongoId, billingCode, grandTotal) {
    try {
        await apiMarkAsPaid(mongoId);
        loadBilling();
        alert(
            '===================================\n' +
            '       RECEIPT PAYMENT SLIP        \n' +
            '===================================\n' +
            'Invoice ID     : ' + billingCode + '\n' +
            'Status         : SETTLED / PAID\n' +
            'Total Rendered : ₱' + grandTotal.toFixed(2) + '\n' +
            '==================================='
        );
    } catch (err) { console.error('Could not mark as paid:', err); }
}

async function searchBillingRecords() {
    const input = document.getElementById('billingSearchInput').value.trim();
    try {
        const bills = input ? await apiSearchBilling(input) : await apiGetBilling();
        renderBillingTable(bills);
    } catch (err) { console.error('Search failed:', err); }
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('manualBillingForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        await apiCreateManualBill({
            patientName: document.getElementById('mBillPatientName').value,
            consultFee:  document.getElementById('mBillConsult').value,
            labFee:      document.getElementById('mBillLab').value,
            prescFee:    document.getElementById('mBillPresc').value,
        });
        this.reset();
        closeModal('manualBillingModal');
        loadBilling();
    });
});