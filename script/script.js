console.log("JavaScript Loaded Successfully");

const userContainer = document.getElementById("userContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

async function fetchUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        loading.style.display = "none";

        users.forEach((user) => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <h2>${user.name}</h2>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
            `;

            userContainer.appendChild(card);
        });

    } catch (err) {
        loading.style.display = "none";
        error.textContent = err.message;
        console.error(err);
    }
}

fetchUsers();