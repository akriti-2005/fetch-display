const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");
const searchBox = document.getElementById("searchBox");
const darkBtn = document.getElementById("darkModeBtn");

let allUsers = []; // store all users for search

// Fetch Function
function fetchUsers() {
    userContainer.innerHTML = "Loading data...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(users => {
            allUsers = users;
            displayUsers(users);
        })
        .catch(err => {
            userContainer.innerHTML = `<p class="error">❌ Network Error! Unable to load users.</p>`;
        });
}

// Display Users
function displayUsers(users) {
    userContainer.innerHTML = "";

    users.forEach(user => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;

        userContainer.appendChild(card);
    });
}

// Search Users
searchBox.addEventListener("input", () => {
    const text = searchBox.value.toLowerCase();
    const filtered = allUsers.filter(u => u.name.toLowerCase().includes(text));
    displayUsers(filtered);
});

// Reload Button
reloadBtn.addEventListener("click", fetchUsers);

// Dark Mode Toggle
darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Initial Fetch
fetchUsers();
