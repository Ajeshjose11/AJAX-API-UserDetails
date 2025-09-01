document.addEventListener("DOMContentLoaded", function () {
    const userContainer = document.getElementById("user-container");
    const searchInput = document.getElementById("searchInput");
    const message = document.getElementById("message");

    let users = [];

    setTimeout(() => {
        let reqObj = new XMLHttpRequest();
        reqObj.open("GET", "https://dummyjson.com/users", true);

        reqObj.onload = function () {
            if (reqObj.status === 200) {
                const response = JSON.parse(reqObj.responseText);
                users = response.users;
                message.style.display = "none";
                displayUsers(users);
            } else {
                message.innerHTML = "<p class='text-red-500'>Error loading data.</p>";
            }
        };

        reqObj.onerror = function () {
            message.innerHTML = "<p class='text-red-500'>Network error. Please try again.</p>";
        };

        reqObj.send();
    }, 4000);


    function displayUsers(usersList) {
        if (usersList.length === 0) {
            userContainer.innerHTML = "<p>No Users Found</p>";
            return;
        }

        userContainer.innerHTML = "";

        usersList.forEach(user => {
            const card = document.createElement("div");
            card.className =
                "bg-gray-900 text-white p-6 rounded-lg shadow-md w-80 text-left " +
                "transition transform hover:scale-105 " +
                "border border-blue-700 hover:border-blue-500 " +
                "hover:ring-4 hover:ring-blue-400 hover:shadow-lg hover:shadow-blue-500/50";

            card.innerHTML = `
        <h3 class="text-xl font-bold mb-2">${user.firstName} ${user.lastName}</h3>
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
      `;

            userContainer.appendChild(card);
        });
    }

    searchInput.addEventListener("input", function () {
        const term = this.value.toLowerCase();

        const filtered = users.filter(user => {
            const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
            return (
                user.firstName.toLowerCase().includes(term) ||
                user.lastName.toLowerCase().includes(term) ||
                fullName.includes(term) ||
                user.email.toLowerCase().includes(term) ||
                user.phone.toLowerCase().includes(term) ||
                user.address.city.toLowerCase().includes(term)
            );
        });

        displayUsers(filtered);
    });
});
