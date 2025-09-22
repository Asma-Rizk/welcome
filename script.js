const form = document.getElementById("userForm");
const errorMsg = document.getElementById("error");
const userTable = document.getElementById("userTable");

// Add user row to table
function addRow(user) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td><button class="deleteBtn">Delete</button></td>
  `;

  // Delete button
  row.querySelector(".deleteBtn").addEventListener("click", () => {
    row.remove();
  });

  userTable.appendChild(row);
}

// Handle form submission
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  // Validation
  if (!name || !email) {
    errorMsg.textContent = "Both fields are required!";
    return;
  }
  if (!email.includes("@")) {
    errorMsg.textContent = "Enter a valid email!";
    return;
  }

  errorMsg.textContent = "";

  // Fake API call
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    body: JSON.stringify({ name, email }),
    headers: { "Content-type": "application/json; charset=UTF-8" }
  });

  const newUser = await response.json();

  // Add new user to table
  addRow(newUser);

  // Reset form
  form.reset();
});
