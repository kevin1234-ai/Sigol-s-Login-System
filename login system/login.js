// Local Storage Functions
function saveUser(username, password) {
  let users = JSON.parse(localStorage.getItem('users')) || {};
  users[username] = password;
  localStorage.setItem('users', JSON.stringify(users));
}

function userExists(username) {
  let users = JSON.parse(localStorage.getItem('users')) || {};
  return users.hasOwnProperty(username);
}

function verifyUser(username, password) {
  let users = JSON.parse(localStorage.getItem('users')) || {};
  return users[username] === password;
}

// View Switching
function showLogin() {
  document.getElementById('loginView').classList.remove('hidden');
  document.getElementById('registerView').classList.add('hidden');
  clearLoginForm();
}

function showRegister() {
  document.getElementById('loginView').classList.add('hidden');
  document.getElementById('registerView').classList.remove('hidden');
  clearRegisterForm();
}

function clearLoginForm() {
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
}

function clearRegisterForm() {
  document.getElementById('reg-username').value = '';
  document.getElementById('reg-password').value = '';
}

// Switch view buttons
document.getElementById('toRegister').addEventListener('click', (e) => {
  e.preventDefault();
  showRegister();
});

document.getElementById('toLogin').addEventListener('click', (e) => {
  e.preventDefault();
  showLogin();
});

// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  
  if (!username || !password) {
    alert('Please enter both username and password');
    return;
  }
  
  if (verifyUser(username, password)) {
    alert('Login successful! Welcome, ' + username);
    clearLoginForm();
  } else {
    alert('Invalid username or password');
  }
});

// Register Form Handler
document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('reg-username').value.trim();
  const password = document.getElementById('reg-password').value.trim();
  
  if (!username || !password) {
    alert('Please enter both username and password');
    return;
  }
  
  if (username.length < 3) {
    alert('Username must be at least 3 characters');
    return;
  }
  
  if (password.length < 3) {
    alert('Password must be at least 3 characters');
    return;
  }
  
  if (userExists(username)) {
    alert('Username already exists');
    return;
  }
  
  saveUser(username, password);
  alert('Registration successful! You can now login.');
  showLogin();
});

// Character button functionality for login
const charButtons = document.getElementsByClassName('char-btn');
for (let i = 0; i < charButtons.length; i++) {
  const button = charButtons[i];
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const char = button.getAttribute('data-char');
    const type = button.getAttribute('data-type');
    const username = document.getElementById('username');
    const password = document.getElementById('password');
    
    // Route characters based on type
    if (type === 'number') {
      password.focus();
      password.value += char;
    } else if (type === 'letter') {
      username.focus();
      username.value += char;
    }
  });
}

// Character button functionality for register
const regCharButtons = document.getElementsByClassName('reg-char-btn');
for (let i = 0; i < regCharButtons.length; i++) {
  const button = regCharButtons[i];
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const char = button.getAttribute('data-char');
    const type = button.getAttribute('data-type');
    const username = document.getElementById('reg-username');
    const password = document.getElementById('reg-password');
    
    // Route characters based on type
    if (type === 'number') {
      password.focus();
      password.value += char;
    } else if (type === 'letter') {
      username.focus();
      username.value += char;
    }
  });
}
