async function fetchUsersData() {

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        let users = await response.json();

        updateTable(users);

    } catch (error) {

        console.log(error);

    }
}

fetchUsersData();

function updateTable(users) {

    let tBody = document.getElementById("table-body");

    users.forEach(user => {

        let tr = document.createElement("tr");

        let address = `
            ${user.address.street},
            ${user.address.suite},
            ${user.address.city},
            ${user.address.zipcode}
        `;

        tr.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${address}</td>
        `;

        tBody.appendChild(tr);

    });
}