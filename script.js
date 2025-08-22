// DOM Elements
const registerSection = document.getElementById('registerSection');
const loginSection = document.getElementById('loginSection');
const dashboard = document.getElementById('dashboard');
const regForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const regMessage = document.getElementById('regMessage');
const loginMessage = document.getElementById('loginMessage');
const showLogin = document.getElementById('showLogin');
const showRegister = document.getElementById('showRegister');
const logoutBtn = document.getElementById('logoutBtn');
const usernameDisplay = document.getElementById('usernameDisplay');
const lastLoginDisplay = document.getElementById('lastLogin');
const togglePassword = document.querySelector('.toggle-password');
const loginPassword = document.getElementById('loginPassword');
const particlesContainer = document.getElementById('particles');

// Key for localStorage
const USER_KEY = 'users';
const LAST_LOGIN_KEY = 'lastLogin';

// Initialize users array
let users = JSON.parse(localStorage.getItem(USER_KEY)) || [];

// Create particles
function createParticles() {
    const particleCount = window.innerWidth < 768 ? 30 : 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 5 + 2;
        const posX = Math.random() * window.innerWidth;
        const posY = Math.random() * window.innerHeight;
        const opacity = Math.random() * 0.5 + 0.1;
        const animationDuration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}px`;
        particle.style.top = `${posY}px`;
        particle.style.opacity = opacity;
        particle.style.animation = `float ${animationDuration}s ease-in-out ${delay}s infinite`;
        
        // Add to container
        particlesContainer.appendChild(particle);
    }
}

// Float animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-100px) translateX(20px); }
        100% { transform: translateY(0) translateX(0); }
    }
`;
document.head.appendChild(style);

// Toggle password visibility
togglePassword?.addEventListener('click', () => {
    const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
    loginPassword.setAttribute('type', type);
    togglePassword.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
});

// Switch to Login Form with animation
showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerSection.style.animation = 'fadeOut 0.5s ease forwards';
    
    setTimeout(() => {
        registerSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
        loginSection.style.animation = 'fadeIn 0.8s ease';
    }, 300);
});

// Switch to Register Form with animation
showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginSection.style.animation = 'fadeOut 0.5s ease forwards';
    
    setTimeout(() => {
        loginSection.classList.add('hidden');
        registerSection.classList.remove('hidden');
        registerSection.style.animation = 'fadeIn 0.8s ease';
    }, 300);
});

//  fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.95); }
    }
`;
document.head.appendChild(fadeOutStyle);

// Handle Registration
regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    
    // Validate username
    if (username.length < 3) {
        showMessage(regMessage, 'Username must be at least 3 characters', 'error');
        return;
    }
    
    // Validate password
    if (password.length < 6) {
        showMessage(regMessage, 'Password must be at least 6 characters', 'error');
        return;
    }
    
    // Check if user exists
    const userExists = users.some(user => user.username === username);
    
    if (userExists) {
        showMessage(regMessage, 'Username already exists', 'error');
    } else {
        // Create new user
        users.push({ username, password });
        localStorage.setItem(USER_KEY, JSON.stringify(users));
        
        showMessage(regMessage, 'Registration successful!', 'success');
        regForm.reset();
        
        // Auto-switch to login after 2 seconds
        setTimeout(() => {
            registerSection.style.animation = 'fadeOut 0.5s ease forwards';
            
            setTimeout(() => {
                registerSection.classList.add('hidden');
                loginSection.classList.remove('hidden');
                loginSection.style.animation = 'fadeIn 0.8s ease';
                regMessage.classList.add('hidden');
            }, 300);
        }, 2000);
    }
});

// Handle Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Find user
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Successful login
        usernameDisplay.textContent = username;
        
        // Set last login time
        const now = new Date();
        const lastLogin = now.toLocaleString();
        localStorage.setItem(LAST_LOGIN_KEY, lastLogin);
        lastLoginDisplay.textContent = lastLogin;
        
        // Animate transition to dashboard
        loginSection.style.animation = 'fadeOut 0.5s ease forwards';
        
        setTimeout(() => {
            loginSection.classList.add('hidden');
            dashboard.classList.remove('hidden');
            dashboard.style.animation = 'fadeIn 0.8s ease';
            
            // Store logged-in state
            sessionStorage.setItem('loggedInUser', username);
        }, 300);
    } else {
        showMessage(loginMessage, 'Invalid username or password', 'error');
        
        // Shake animation for error
        loginForm.style.animation = 'shake 0.5s';
        setTimeout(() => {
            loginForm.style.animation = '';
        }, 500);
    }
});

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-10px); }
        40%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(shakeStyle);

// Handle Logout
logoutBtn.addEventListener('click', () => {
    // Animate logout
    dashboard.style.animation = 'fadeOut 0.5s ease forwards';
    
    setTimeout(() => {
        sessionStorage.removeItem('loggedInUser');
        dashboard.classList.add('hidden');
        loginSection.classList.remove('hidden');
        loginSection.style.animation = 'fadeIn 0.8s ease';
        loginForm.reset();
    }, 300);
});

// Check if user is already logged in
window.addEventListener('load', () => {
    createParticles();
    
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    if (loggedInUser) {
        usernameDisplay.textContent = loggedInUser;
        
        // Set last login time if available
        const lastLogin = localStorage.getItem(LAST_LOGIN_KEY);
        if (lastLogin) {
            lastLoginDisplay.textContent = lastLogin;
        }
        
        loginSection.classList.add('hidden');
        registerSection.classList.add('hidden');
        dashboard.classList.remove('hidden');
    }
});

// Show message function
function showMessage(element, text, type) {
    element.textContent = text;
    element.className = `message ${type}`;
    element.classList.remove('hidden');
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        element.classList.add('hidden');
    }, 3000);
}

// Input validation indicators
document.getElementById('regUsername')?.addEventListener('input', function() {
    const isValid = this.value.length >= 3;
    this.style.borderColor = isValid ? '#00C851' : '#ff4444';
});

document.getElementById('regPassword')?.addEventListener('input', function() {
    const isValid = this.value.length >= 6;
    this.style.borderColor = isValid ? '#00C851' : '#ff4444';
});

particlesJS("particles-js", {
  particles: {
    number: { value: 120, density: { enable: true, value_area: 800 } },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: "#ffffff", opacity: 0.4, width: 1 },
    move: {
      enable: true,
      speed: 10, 
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" }
    },
    modes: {
      repulse: { distance: 100, duration: 0.4 }
    }
  },
  retina_detect: true
});


