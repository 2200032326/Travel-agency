// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Modal Functions
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function showSignupModal() {
    document.getElementById('signupModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

function switchToSignup() {
    closeModal('loginModal');
    showSignupModal();
}

function switchToLogin() {
    closeModal('signupModal');
    showLoginModal();
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const bookingModal = document.getElementById('bookingModal');
    
    if (event.target === loginModal) {
        closeModal('loginModal');
    }
    if (event.target === signupModal) {
        closeModal('signupModal');
    }
    if (event.target === bookingModal) {
        closeModal('bookingModal');
    }
});

// Booking Modal Functions
function openBookingModal(destination, price) {
    document.getElementById('bookingDestination').textContent = destination;
    document.getElementById('bookingPrice').textContent = price;
    document.getElementById('summaryBasePrice').textContent = price;
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingCheckIn').min = today;
    document.getElementById('bookingCheckOut').min = today;
    
    // Reset form
    document.getElementById('bookingForm').reset();
    updateBookingSummary();
    
    document.getElementById('bookingModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Update booking summary when travelers change
document.addEventListener('DOMContentLoaded', function() {
    const travelersSelect = document.getElementById('bookingTravelers');
    if (travelersSelect) {
        travelersSelect.addEventListener('change', updateBookingSummary);
    }
    
    const checkInDate = document.getElementById('bookingCheckIn');
    const checkOutDate = document.getElementById('bookingCheckOut');
    
    if (checkInDate && checkOutDate) {
        checkInDate.addEventListener('change', function() {
            checkOutDate.min = this.value;
            if (checkOutDate.value && checkOutDate.value <= this.value) {
                checkOutDate.value = '';
            }
        });
    }
});

function updateBookingSummary() {
    const travelersSelect = document.getElementById('bookingTravelers');
    const basePriceText = document.getElementById('summaryBasePrice').textContent;
    const travelersText = document.getElementById('summaryTravelers');
    const totalPriceText = document.getElementById('summaryTotalPrice');
    
    if (travelersSelect && basePriceText && travelersText && totalPriceText) {
        const travelers = travelersSelect.value;
        travelersText.textContent = travelers ? `${travelers} ${travelers === '1' ? 'Person' : 'People'}` : '0';
        
        if (travelers && basePriceText !== '$0') {
            // Extract price number from text like "$899" or "$1,299"
            const basePrice = parseFloat(basePriceText.replace(/[$,]/g, ''));
            const totalPrice = basePrice * parseInt(travelers);
            totalPriceText.textContent = `$${totalPrice.toLocaleString()}`;
        } else {
            totalPriceText.textContent = '$0';
        }
    }
}

// Form Validation and Submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Real login process
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Logging in...';
    submitBtn.disabled = true;

    fetch('http://localhost:5002/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.token) {
            showNotification('Login successful! Welcome back!', 'success');
            closeModal('loginModal');
            // Store token and user info in localStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            // Update UI to show logged in state
            updateUserInterface(data.user.email);
            this.reset();
        } else {
            showNotification(data.message || 'Login failed', 'error');
        }
    })
    .catch(() => {
        showNotification('Login failed. Please try again.', 'error');
    })
    .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
});

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Real signup process
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Creating account...';
    submitBtn.disabled = true;

    fetch('http://localhost:5002/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password, phone: '' })
    })
    .then(response => response.json())
    .then(data => {
        if (data.userId) {
            showNotification('Account created successfully! Welcome to Travel Tourist Agency!', 'success');
            closeModal('signupModal');
            this.reset();
            // Optionally, auto-login or update UI
            updateUserInterface(email);
        } else {
            showNotification(data.message || 'Signup failed', 'error');
        }
    })
    .catch(() => {
        showNotification('Signup failed. Please try again.', 'error');
    })
    .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            margin-left: 1rem;
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Update user interface after login/signup
function updateUserInterface(email) {
    const navAuth = document.querySelector('.nav-auth');
    const userEmail = email.split('@')[0]; // Get username part
    
    // Hide login/signup buttons and show user menu
    document.querySelector('.btn-login').style.display = 'none';
    document.querySelector('.btn-signup').style.display = 'none';
    document.querySelector('.user-menu').style.display = 'flex';
    
    // Update profile information
    updateProfileInfo(userEmail, email);
}

// Update profile information
function updateProfileInfo(username, email) {
    document.getElementById('profileName').textContent = username;
    document.getElementById('profileEmail').textContent = email;
    document.getElementById('profileFormName').value = username;
    document.getElementById('profileFormEmail').value = email;
}

// Logout function
function logout() {
    // Show login/signup buttons and hide user menu
    document.querySelector('.btn-login').style.display = 'block';
    document.querySelector('.btn-signup').style.display = 'block';
    document.querySelector('.user-menu').style.display = 'none';
    
    showNotification('You have been logged out successfully', 'info');
}

// Profile Modal Functions
function showProfileModal() {
    document.getElementById('profileModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    loadUserBookings();
}

// Tab switching function
function switchTab(tabName) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab and content
    event.target.classList.add('active');
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // Load bookings when switching to bookings tab
    if (tabName === 'bookings') {
        loadUserBookings();
    }
}

// Sample bookings data (in a real app, this would come from a database)
// Bookings will be loaded from backend
let userBookings = [];

// Load user bookings
function loadUserBookings() {
    const bookingsList = document.getElementById('bookingsList');
    const noBookings = document.getElementById('noBookings');
    const totalBookings = document.getElementById('totalBookings');
    const upcomingTrips = document.getElementById('upcomingTrips');
    
    // Fetch bookings from backend
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        bookingsList.style.display = 'none';
        noBookings.style.display = 'block';
        totalBookings.textContent = '0';
        upcomingTrips.textContent = '0';
        return;
    }
    fetch(`http://localhost:5002/api/bookings/${user.id}`)
        .then(res => res.json())
        .then(bookings => {
            userBookings = bookings;
            if (userBookings.length === 0) {
                bookingsList.style.display = 'none';
                noBookings.style.display = 'block';
                totalBookings.textContent = '0';
                upcomingTrips.textContent = '0';
                return;
            }
            bookingsList.style.display = 'block';
            noBookings.style.display = 'none';
            totalBookings.textContent = userBookings.length;
            const upcoming = userBookings.filter(booking => 
                new Date(booking.check_in) > new Date() && booking.status !== 'completed'
            ).length;
            upcomingTrips.textContent = upcoming;
            bookingsList.innerHTML = userBookings.map(booking => `
                <div class="booking-card">
                    <div class="booking-card-header">
                        <div class="booking-destination-info">
                            <h4>${booking.destination_name}</h4>
                            <p>Booking ID: #${booking.id.toString().padStart(4, '0')}</p>
                        </div>
                        <span class="booking-status ${booking.status}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                    </div>
                    <div class="booking-details">
                        <div class="booking-detail">
                            <span class="booking-detail-label">Check-in</span>
                            <span class="booking-detail-value">${formatDate(booking.check_in)}</span>
                        </div>
                        <div class="booking-detail">
                            <span class="booking-detail-label">Check-out</span>
                            <span class="booking-detail-value">${formatDate(booking.check_out)}</span>
                        </div>
                        <div class="booking-detail">
                            <span class="booking-detail-label">Travelers</span>
                            <span class="booking-detail-value">${booking.travelers} ${booking.travelers === 1 ? 'Person' : 'People'}</span>
                        </div>
                        <div class="booking-detail">
                            <span class="booking-detail-label">Total Price</span>
                            <span class="booking-detail-value">$${booking.total_price.toLocaleString()}</span>
                        </div>
                    </div>
                    <div class="booking-actions">
                        <button class="btn-action btn-view" onclick="viewBookingDetails(${booking.id})">View Details</button>
                        ${booking.status === 'pending' || booking.status === 'confirmed' ? 
                            `<button class="btn-action btn-cancel" onclick="cancelBooking(${booking.id})">Cancel</button>` : 
                            ''
                        }
                    </div>
                </div>
            `).join('');
        });
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// View booking details
function viewBookingDetails(bookingId) {
    const booking = userBookings.find(b => b.id === bookingId);
    if (booking) {
        showNotification(`Booking Details: ${booking.destination} - ${formatDate(booking.checkIn)} to ${formatDate(booking.checkOut)}`, 'info');
    }
}

// Cancel booking
function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        userBookings = userBookings.filter(b => b.id !== bookingId);
        loadUserBookings();
        showNotification('Booking cancelled successfully', 'success');
    }
}

// Add new booking (called when booking is confirmed)
function addNewBooking(bookingData) {
    const newBooking = {
        id: userBookings.length + 1,
        destination: bookingData.destination,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        travelers: parseInt(bookingData.travelers),
        totalPrice: bookingData.totalPrice,
        status: 'pending',
        bookingDate: new Date().toISOString().split('T')[0]
    };
    
    userBookings.unshift(newBooking); // Add to beginning of array
    showNotification('New booking added to your profile!', 'success');
}

// Booking form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const destinationName = document.getElementById('bookingDestination').textContent;
    const travelers = document.getElementById('bookingTravelers').value;
    const checkIn = document.getElementById('bookingCheckIn').value;
    const checkOut = document.getElementById('bookingCheckOut').value;
    const basePrice = parseFloat(document.getElementById('summaryBasePrice').textContent.replace(/[$,]/g, ''));
    const totalPrice = basePrice * parseInt(travelers);
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        showNotification('Please login to book.', 'error');
        return;
    }
    // Find destinationId by name (assumes destinations are loaded somewhere)
    fetch('http://localhost:5002/api/destinations')
        .then(res => res.json())
        .then(destinations => {
            const destination = destinations.find(d => d.name === destinationName);
            if (!destination) {
                showNotification('Destination not found.', 'error');
                return;
            }
            const bookingData = {
                userId: user.id,
                destinationId: destination.id,
                travelers: travelers,
                checkIn: checkIn,
                checkOut: checkOut,
                totalPrice: totalPrice
            };
            const submitBtn = document.getElementById('bookingForm').querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<span class="loading"></span> Processing...';
            submitBtn.disabled = true;
            fetch('http://localhost:5002/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookingData)
            })
            .then(res => res.json())
            .then(data => {
                if (data.bookingId) {
                    showNotification('Booking created successfully!', 'success');
                    closeModal('bookingModal');
                    loadUserBookings();
                } else {
                    showNotification(data.message || 'Booking failed', 'error');
                }
            })
            .catch(() => {
                showNotification('Booking failed. Please try again.', 'error');
            })
            .finally(() => {
                document.getElementById('bookingForm').reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
});

// Profile form submission
document.getElementById('profileForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Updating...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Update profile information
        const name = document.getElementById('profileFormName').value;
        const email = document.getElementById('profileFormEmail').value;
        const phone = document.getElementById('profileFormPhone').value;
        
        // Update display
        document.getElementById('profileName').textContent = name;
        document.getElementById('profileEmail').textContent = email;
        document.getElementById('profilePhone').textContent = phone;
        
        showNotification('Profile updated successfully!', 'success');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Contact form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Scroll to destinations function
function scrollToDestinations() {
    const destinationsSection = document.getElementById('destinations');
    if (destinationsSection) {
        destinationsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Add animation to destination cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe destination cards
document.querySelectorAll('.destination-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add click handlers for destination cards
document.querySelectorAll('.btn-card').forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.destination-card');
        const destination = card.querySelector('h3').textContent;
        showNotification(`Booking ${destination} - Please login to continue`, 'info');
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        
        if (loginModal.style.display === 'block') {
            closeModal('loginModal');
        }
        if (signupModal.style.display === 'block') {
            closeModal('signupModal');
        }
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation to page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Service cards now use onclick handlers directly in HTML
});

// Add form field focus effects
document.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    field.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// Add password strength indicator for signup
document.getElementById('signupPassword').addEventListener('input', function() {
    const password = this.value;
    const strengthIndicator = document.getElementById('passwordStrength') || createPasswordStrengthIndicator();
    
    let strength = 0;
    let message = '';
    
    if (password.length >= 6) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    
    switch (strength) {
        case 0:
        case 1:
            message = 'Weak';
            strengthIndicator.style.color = '#ef4444';
            break;
        case 2:
        case 3:
            message = 'Medium';
            strengthIndicator.style.color = '#f59e0b';
            break;
        case 4:
        case 5:
            message = 'Strong';
            strengthIndicator.style.color = '#10b981';
            break;
    }
    
    strengthIndicator.textContent = `Password strength: ${message}`;
});

function createPasswordStrengthIndicator() {
    const indicator = document.createElement('div');
    indicator.id = 'passwordStrength';
    indicator.style.cssText = `
        font-size: 0.8rem;
        margin-top: 0.5rem;
        font-weight: 500;
    `;
    
    const passwordField = document.getElementById('signupPassword');
    passwordField.parentElement.appendChild(indicator);
    
    return indicator;
}
