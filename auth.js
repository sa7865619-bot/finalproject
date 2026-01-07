// Function to create new user account
function signupUser() {
  let name = document.getElementById("userName").value.trim();
  let email = document.getElementById("signupEmail").value.trim();
  let pass = document.getElementById("signupPass").value;

  // Check if all fields are filled
  if (!name || !email || !pass) {
    alert("Please fill all fields");
    return;
  }

  // Retrieve existing users from localStorage
  let users = JSON.parse(localStorage.getItem("userAccounts")) || [];

  // Check if email already exists
  let existingUser = users.find(user => user.email === email);
  if (existingUser) {
    alert("Email already registered! Please login.");
    return;
  }

  // Add new user
  users.push({ name, email, pass });
  localStorage.setItem("userAccounts", JSON.stringify(users));

  alert("Account created successfully!");
  window.location.href = "login.html";
}

// Function to login user
function loginUser() {
  let email = document.getElementById("loginEmail").value.trim();
  let pass = document.getElementById("loginPass").value;

  if (!email || !pass) {
    alert("Please fill all fields");
    return;
  }

  // Retrieve users from localStorage
  let users = JSON.parse(localStorage.getItem("userAccounts")) || [];

  // Find matching user
  let matchedUser = users.find(user => user.email === email && user.pass === pass);

  if (matchedUser) {
    alert("Login successful! Welcome " + matchedUser.name);
    // Store logged-in user info (optional)
    localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password");
  }
}
