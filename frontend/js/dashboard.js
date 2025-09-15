document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // Decode JWT to get user info
    const decodedToken = JSON.parse(atob(token.split('.')[1]));
    const { id: userId, role: userRole } = decodedToken;

    const welcomeMessage = document.getElementById('welcome-message');
    // We don't have the username in the token, so we'll just use the role for now.
    welcomeMessage.textContent = `Welcome! (Role: ${userRole})`;

    // Show the correct dashboard based on the user's role
    const customerDashboard = document.getElementById('customer-dashboard');
    const labourDashboard = document.getElementById('labour-dashboard');
    const dealerDashboard = document.getElementById('dealer-dashboard');

    if (customerDashboard) customerDashboard.style.display = 'none';
    if (labourDashboard) labourDashboard.style.display = 'none';
    if (dealerDashboard) dealerDashboard.style.display = 'none';

    const activeDashboard = document.getElementById(`${userRole}-dashboard`);
    if (activeDashboard) {
        activeDashboard.style.display = 'block';
    }


    if (userRole === 'customer') {
        loadCustomerDashboard(token);
    } else if (userRole === 'labour') {
        loadLabourDashboard(token, userId);
    } else if (userRole === 'dealer') {
        loadDealerDashboard(token, userId);
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = 'index.html';
    });
});

async function loadCustomerDashboard(token) {
    const bookingsContainer = document.getElementById('customer-bookings');
    try {
        const res = await fetch('http://localhost:3000/api/bookings/customer', {
            headers: { 'x-auth-token': token }
        });
        const bookings = await res.json();
        if(bookings.length > 0){
             bookingsContainer.innerHTML = bookings.map(b => `<p>Booking ID: ${b.id}, Date: ${b.booking_date}, Status: ${b.status}</p>`).join('');
        } else {
            bookingsContainer.innerHTML = "<p>You have no bookings.</p>";
        }
    } catch (error) {
        console.error('Error loading customer bookings:', error);
    }
}

async function loadLabourDashboard(token, userId) {
    const profileContainer = document.getElementById('labour-profile');
    const bookingsContainer = document.getElementById('labour-bookings');
    try {
        // Load profile
        const profileRes = await fetch(`http://localhost:3000/api/labour/profile/${userId}`, {
            headers: { 'x-auth-token': token }
        });
        const profile = await profileRes.json();
        if(profile){
            profileContainer.innerHTML = `<p>Description: ${profile.description}</p><p>Rate: $${profile.rate}/hr</p>`;
        } else {
            profileContainer.innerHTML = "<p>Please complete your profile.</p>";
        }


        // Load bookings
        const bookingsRes = await fetch('http://localhost:3000/api/bookings/labour', {
            headers: { 'x-auth-token': token }
        });
        const bookings = await bookingsRes.json();
        if(bookings.length > 0){
            bookingsContainer.innerHTML = bookings.map(b => `<p>Booking ID: ${b.id}, Date: ${b.booking_date}, Status: ${b.status}</p>`).join('');
        } else {
            bookingsContainer.innerHTML = "<p>You have no bookings.</p>";
        }
    } catch (error) {
        console.error('Error loading labour dashboard:', error);
    }
}

async function loadDealerDashboard(token, userId) {
    const profileContainer = document.getElementById('dealer-profile');
    try {
        const res = await fetch(`http://localhost:3000/api/dealers/profile/${userId}`, {
            headers: { 'x-auth-token': token }
        });
        const profile = await res.json();
        if(profile){
            profileContainer.innerHTML = `<p>Company: ${profile.company_name}</p><p>Materials: ${profile.materials}</p><p>Address: ${profile.address}</p>`;
        } else {
             profileContainer.innerHTML = "<p>Please complete your profile.</p>";
        }
    } catch (error) {
        console.error('Error loading dealer dashboard:', error);
    }
}
