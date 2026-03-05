const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// -----------------------------
// Mobile Navigation
// -----------------------------
if(bar){ bar.addEventListener('click', () => { nav.classList.add('active'); }); }
if(close){ close.addEventListener('click', () => { nav.classList.remove('active'); }); }

// -----------------------------
// Dark Mode Toggle Logic
// -----------------------------
if (themeToggle) {
    const currentTheme = localStorage.getItem('theme');
    const icon = themeToggle.querySelector('i');

    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        if(icon) { icon.classList.replace('fa-moon-o', 'fa-sun-o'); }
    }

    themeToggle.addEventListener('click', (e) => {
        e.preventDefault();
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('fa-moon-o', 'fa-sun-o');
        } else {
            localStorage.setItem('theme', 'light');
            icon.classList.replace('fa-sun-o', 'fa-moon-o');
        }
    });
}

// -----------------------------
// Toast Notification System
// -----------------------------
function showToast(message, isSuccess = true) {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.classList.add('toast');
    const iconClass = isSuccess ? 'fa-check-circle' : 'fa-exclamation-circle';
    const color = isSuccess ? 'var(--primary-color)' : '#ff4757';
    
    toast.style.backgroundColor = color;
    toast.innerHTML = `<i class="fa ${iconClass}"></i> ${message}`;
    toastContainer.appendChild(toast);

    // Trigger Slide in
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400); 
    }, 3000);
}

// -----------------------------
// Authentication System (Login/Register)
// -----------------------------
const regForm = document.getElementById('RegForm');
const loginForm = document.getElementById('LoginForm');

// Registration Logic
if (regForm) {
    regForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        // Save user to Local Storage
        const user = { username, email, password };
        localStorage.setItem('novari_user', JSON.stringify(user));
        
        showToast("Account created! Please sign in.");
        
        // Clear form and slide to login
        regForm.reset();
        login(); // Calls the function from login.html to slide the UI back to login
    });
}

// Login Logic
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const usernameInput = document.getElementById('login-username').value;
        const passwordInput = document.getElementById('login-password').value;
        
        // Retrieve saved user
        const storedUserStr = localStorage.getItem('novari_user');
        
        if (storedUserStr) {
            const storedUser = JSON.parse(storedUserStr);
            
            // Check credentials
            if (storedUser.username === usernameInput && storedUser.password === passwordInput) {
                // Set logged-in state
                localStorage.setItem('novari_isLoggedIn', 'true');
                showToast(`Welcome back, ${storedUser.username}!`);
                
                // Redirect to home page after a brief moment
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showToast("Invalid username or password.", false);
            }
        } else {
            showToast("No account found. Please register.", false);
        }
    });
}

// -----------------------------
// Check Login State globally
// -----------------------------
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('novari_isLoggedIn');
    const accountIcon = document.querySelector('#account i');
    
    // If user is logged in, change the account icon color to primary color
    if (isLoggedIn === 'true' && accountIcon) {
        accountIcon.style.color = 'var(--primary-color)';
    }
});

// -----------------------------
// Payment & Cart Logic
// -----------------------------
const buyNowBtn = document.getElementById('buyNowBtn');
const paymentModal = document.getElementById('paymentModal');
const closeModal = document.getElementById('closeModal');
const payBtns = document.querySelectorAll('.pay-btn');

// Open Modal
if (buyNowBtn && paymentModal && closeModal) {
    buyNowBtn.addEventListener('click', () => {
        // Check if logged in before allowing purchase
        if(localStorage.getItem('novari_isLoggedIn') !== 'true') {
            showToast("Please log in to make a purchase.", false);
            setTimeout(() => { window.location.href = 'login.html'; }, 1500);
            return;
        }
        paymentModal.classList.add('active');
    });

    // Close Modal
    closeModal.addEventListener('click', () => {
        paymentModal.classList.remove('active');
    });
    paymentModal.addEventListener('click', (e) => {
        if(e.target === paymentModal) paymentModal.classList.remove('active');
    });
}

// Process Payment Simulation
if(payBtns) {
    payBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            // Simulate processing time
            const originalContent = btn.innerHTML;
            btn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Processing...';
            btn.style.pointerEvents = 'none'; // Disable button while processing
            
            setTimeout(() => {
                paymentModal.classList.remove('active');
                showToast("Payment Successful! Order Confirmed.");
                
                // Reset button state and reload page to simulate completed process
                setTimeout(() => { location.reload(); }, 2000); 
            }, 1500);
        });
    });
}

// Handle Add to Cart Clicks globally
function addToCart(e) {
    if(e) e.stopPropagation(); 
    showToast("Item successfully added to cart!");
}

document.querySelectorAll('.pro .cart').forEach(cartIcon => {
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        addToCart(e);
    });
});