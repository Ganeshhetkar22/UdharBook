const API_BASE_URL = window.location.origin + '/api';

let customers = [];
let udharEntries = [];

function showNotification(message, type = 'success') {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification ${type} show`;

  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

async function fetchDashboard() {
  try {
    const response = await fetch(`${API_BASE_URL}/udhar/dashboard`);
    const result = await response.json();

    if (result.success) {
      document.getElementById('totalPending').textContent = `₹${result.data.totalPending.toFixed(2)}`;
      document.getElementById('totalPaid').textContent = `₹${result.data.totalPaid.toFixed(2)}`;
      document.getElementById('totalEntries').textContent = result.data.totalEntries;
    }
  } catch (error) {
    console.error('Error fetching dashboard:', error);
  }
}

async function fetchCustomers() {
  try {
    const response = await fetch(`${API_BASE_URL}/customers`);
    const result = await response.json();

    if (result.success) {
      customers = result.data;
      renderCustomersTable();
      updateCustomerDropdown();
    }
  } catch (error) {
    console.error('Error fetching customers:', error);
    showNotification('Failed to load customers', 'error');
  }
}

async function fetchUdharEntries() {
  try {
    const response = await fetch(`${API_BASE_URL}/udhar`);
    const result = await response.json();

    if (result.success) {
      udharEntries = result.data;
      renderUdharTable();
    }
  } catch (error) {
    console.error('Error fetching udhar entries:', error);
    showNotification('Failed to load udhar entries', 'error');
  }
}

function renderCustomersTable() {
  const tbody = document.getElementById('customersTableBody');

  if (customers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3" class="no-data">No customers yet</td></tr>';
    return;
  }

  tbody.innerHTML = customers.map(customer => `
    <tr>
      <td>${customer.name}</td>
      <td>${customer.phone || 'N/A'}</td>
      <td style="font-weight: bold; color: ${customer.totalPending > 0 ? '#e74c3c' : '#27ae60'}">
        ₹${customer.totalPending.toFixed(2)}
      </td>
    </tr>
  `).join('');
}

function renderUdharTable() {
  const tbody = document.getElementById('udharTableBody');

  if (udharEntries.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="no-data">No udhar entries yet</td></tr>';
    return;
  }

  tbody.innerHTML = udharEntries.map(entry => `
    <tr>
      <td>
        <strong>${entry.customer_name}</strong>
        ${entry.customer_phone ? `<br><small>${entry.customer_phone}</small>` : ''}
      </td>
      <td style="font-weight: bold;">₹${entry.amount.toFixed(2)}</td>
      <td>${new Date(entry.date).toLocaleDateString()}</td>
      <td>
        <span class="status-badge status-${entry.status}">
          ${entry.status}
        </span>
      </td>
      <td>
        ${entry.status === 'pending'
          ? `<button class="btn btn-success" onclick="markAsPaid('${entry.id}')">Mark Paid</button>`
          : '<span style="color: #27ae60;">✓ Paid</span>'
        }
      </td>
    </tr>
  `).join('');
}

function updateCustomerDropdown() {
  const select = document.getElementById('selectCustomer');
  const currentValue = select.value;

  select.innerHTML = '<option value="">-- Select Customer --</option>' +
    customers.map(customer =>
      `<option value="${customer.id}">${customer.name}${customer.phone ? ` (${customer.phone})` : ''}</option>`
    ).join('');

  if (currentValue) {
    select.value = currentValue;
  }
}

document.getElementById('customerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();

  if (!name) {
    showNotification('Please enter customer name', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/customers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, phone })
    });

    const result = await response.json();

    if (result.success) {
      showNotification('Customer added successfully!', 'success');
      document.getElementById('customerForm').reset();
      await fetchCustomers();
    } else {
      showNotification(result.message || 'Failed to add customer', 'error');
    }
  } catch (error) {
    console.error('Error adding customer:', error);
    showNotification('Failed to add customer', 'error');
  }
});

document.getElementById('udharForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const customer_id = document.getElementById('selectCustomer').value;
  const amount = parseFloat(document.getElementById('udharAmount').value);
  const dateInput = document.getElementById('udharDate').value;

  if (!customer_id) {
    showNotification('Please select a customer', 'error');
    return;
  }

  if (!amount || amount <= 0) {
    showNotification('Please enter a valid amount', 'error');
    return;
  }

  const date = dateInput ? new Date(dateInput).toISOString() : new Date().toISOString();

  try {
    const response = await fetch(`${API_BASE_URL}/udhar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ customer_id, amount, date })
    });

    const result = await response.json();

    if (result.success) {
      showNotification('Udhar entry added successfully!', 'success');
      document.getElementById('udharForm').reset();
      await fetchUdharEntries();
      await fetchCustomers();
      await fetchDashboard();
    } else {
      showNotification(result.message || 'Failed to add udhar entry', 'error');
    }
  } catch (error) {
    console.error('Error adding udhar:', error);
    showNotification('Failed to add udhar entry', 'error');
  }
});

async function markAsPaid(id) {
  if (!confirm('Mark this udhar as paid?')) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/udhar/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();

    if (result.success) {
      showNotification('Udhar marked as paid!', 'success');
      await fetchUdharEntries();
      await fetchCustomers();
      await fetchDashboard();
    } else {
      showNotification(result.message || 'Failed to update status', 'error');
    }
  } catch (error) {
    console.error('Error updating udhar:', error);
    showNotification('Failed to update status', 'error');
  }
}

function setTodayDate() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('udharDate').value = today;
}

async function initApp() {
  setTodayDate();
  await fetchDashboard();
  await fetchCustomers();
  await fetchUdharEntries();
}

initApp();
