// Tab switching
document.getElementById("tab-register").addEventListener("click", function(){
  this.classList.add("active");
  document.getElementById("tab-login").classList.remove("active");
  document.getElementById("registerForm").style.display = "block";
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("message").textContent = "";
});

document.getElementById("tab-login").addEventListener("click", function(){
  this.classList.add("active");
  document.getElementById("tab-register").classList.remove("active");
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("message").textContent = "";
});

// 📌 Function: get all users from localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// 📌 Function: save users back to localStorage
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Register (Save new user)
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let users = getUsers();
  let email = document.getElementById("regEmail").value;

  // Check if email already exists
  let exists = users.some(u => u.email === email);
  if (exists) {
    document.getElementById("message").style.color = "red";
    document.getElementById("message").textContent = "Email already registered!";
    return;
  }

  // Create new user
  let newUser = {
    id: Date.now(), // acts like AUTO_INCREMENT
    name: document.getElementById("regName").value,
    email: email,
    password: document.getElementById("regPassword").value,
    role: document.getElementById("regRole").value,
    dateRegistered: new Date().toLocaleString()
  };

  users.push(newUser);   // add to users array
  saveUsers(users);      // save back to storage

  document.getElementById("message").style.color = "green";
  document.getElementById("message").textContent = "Registered successfully! You can now login.";
  document.getElementById("tab-login").click();
});

// Login (Check from LocalStorage)
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let users = getUsers();
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let foundUser = users.find(u => u.email === email && u.password === password);

  if (foundUser) {
    document.querySelector(".card").innerHTML = `
      <h2 style='color:green;'>Successfully logged in!</h2>
      <p><strong>ID:</strong> ${foundUser.id}</p>
      <p><strong>Name:</strong> ${foundUser.name}</p>
      <p><strong>Email:</strong> ${foundUser.email}</p>
      <p><strong>Role:</strong> ${foundUser.role}</p>
      <p><strong>Registered On:</strong> ${foundUser.dateRegistered}</p>
    `;
  } else {
    document.getElementById("message").style.color = "red";
    document.getElementById("message").textContent = "Your email or password is incorrect!";
  }
});
