// Load Registrations
async function loadRegistrations() {
    const res = await fetch('/api/registrations');
    const data = await res.json();
    const tbody = document.querySelector('#registrations-table tbody');
    tbody.innerHTML = "";

    data.forEach((item) => {
        const row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.phone}</td>
                <td>${item.email}</td>
                <td>${item.plan}</td>
                <td>${item.createdAt}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Load Contact Messages
async function loadContacts() {
    const res = await fetch('/api/contacts');
    const data = await res.json();
    const tbody = document.querySelector('#contacts-table tbody');
    tbody.innerHTML = "";

    data.forEach((item) => {
        const row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.phone}</td>
                <td>${item.email}</td>
                <td>${item.message}</td>
                <td>${item.createdAt}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

loadRegistrations();
loadContacts();