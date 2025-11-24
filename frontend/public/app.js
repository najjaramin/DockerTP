const form = document.getElementById('contactForm');
const contactList = document.getElementById('contactList');
const message = document.getElementById('message');

async function loadContacts() {
    const res = await fetch('/contacts');
    const contacts = await res.json();
    contactList.innerHTML = '';

    contacts.forEach(c => {
        const div = document.createElement('div');
        div.classList.add('col-12');

        div.innerHTML = `
            <div class="card p-3 d-flex flex-row justify-content-between align-items-center">
                <div>
                    <h5>${c.prenom} ${c.nom}</h5>
                    <p class="mb-0">${c.email}</p>
                </div>
                <button class="btn btn-danger btn-sm" onclick="deleteContact(${c.id})">
                    Supprimer
                </button>
            </div>
        `;

        contactList.appendChild(div);
    });
}

async function deleteContact(id) {
    await fetch(`/delete/${id}`, { method: "DELETE" });
    loadContacts();
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = new URLSearchParams(new FormData(form));

    await fetch('/add', {
        method: "POST",
        body: data
    });

    message.textContent = "Contact ajouté avec succès !";
    setTimeout(() => message.textContent = "", 3000);

    form.reset();
    loadContacts();
});

loadContacts();
