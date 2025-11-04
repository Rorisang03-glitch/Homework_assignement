// DATA MODELS & INITIALIZATION
// Initialize empty arrays in localStorage if they don't exist
if (!localStorage.getItem('bookings')) {
    localStorage.setItem('bookings', JSON.stringify([]));
}
if (!localStorage.getItem('drivers')) {
    // Pre-populate with some demo drivers
    const demoDrivers = [
        { id: generateGUID(), firstName: 'Brad', lastName: 'Simmons', phone: '+2776 867 7864', service: 'ALS', image: 'images/driver_brad.jpg' },
        { id: generateGUID(), firstName: 'Jessica', lastName: 'Clarkson', phone: '+2776 867 7864', service: 'BLS', image: 'images/driver_jessica.jpg' }
    ];
    localStorage.setItem('drivers', JSON.stringify(demoDrivers));
}
if (!localStorage.getItem('vehicles')) {
    // Pre-populate with some demo vehicles
    const demoVehicles = [
        { id: generateGUID(), type: 'Type 1', registration: 'ABC 123 GP', service: 'ALS', image: 'images/vehicle_type1.jpg' },
        { id: generateGUID(), type: 'Type 2', registration: 'XYZ 789 GP', service: 'BLS', image: 'images/vehicle_type2.jpg' }
    ];
    localStorage.setItem('vehicles', JSON.stringify(demoVehicles));
}

// UTILITY FUNCTIONS
function generateGUID() {
    // Simple GUID generator for this context
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}
function showScreen(screenId) {
    // Hide all screens
    $('.app-screen').addClass('d-none');
    // Show the requested screen
    $(`#${screenId}`).removeClass('d-none');
}
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}
function saveData(key, dataArray) {
    localStorage.setItem(key, JSON.stringify(dataArray));
}

// CORE APPLICATION LOGIC
$(document).ready(function () {

    // SPA Navigation using URL Hash
    function handleHashChange() {
        const hash = window.location.hash.substring(1); // Remove the '#'
        switch (hash) {
            case 'home':
                showScreen('homeScreen');
                break;
            case 'selectService':
                showScreen('selectServiceScreen');
                break;
            case 'bookingForm':
                showScreen('bookingFormScreen');
                // You would populate dropdowns here based on a selected service
                break;
            case 'bookingConfirmed':
                showScreen('bookingConfirmedScreen');
                break;
            case 'rideHistory':
                showScreen('rideHistoryScreen');
                renderRideHistory(); // Call a function to populate the list
                break;
            case 'manage':
                showScreen('manageScreen');
                renderManagementTables(); // Call a function to populate tables
                break;
            default:
                // If no hash or unknown hash, go home
                window.location.hash = 'home';
                showScreen('homeScreen');
        }
    }
    // Handle initial load and hash changes
    $(window).on('hashchange', handleHashChange);
    handleHashChange(); // Trigger on initial load

    // Navbar Link Clicks (alternative to using <a href="#...">)
    $('.nav-link-home').click(() => { window.location.hash = 'home'; });
    $('.nav-link-history').click(() => { window.location.hash = 'rideHistory'; });
    $('.nav-link-manage').click(() => { window.location.hash = 'manage'; });

    // Home Screen Button Clicks
    $('#bookAmbulanceBtn').click(() => { window.location.hash = 'selectService'; });
    $('#sosBtn').click(handleSOS);

    // **PLACEHOLDER: You will add many more event listeners here**
    // - For clicking on services
    // - For submitting the booking form
    // - For all CRUD operations on the Manage screen
    // - For the search and export buttons

});

// MAIN FEATURE FUNCTIONS (You need to complete these)
function handleSOS() {
    console.log("SOS button clicked");
    // 1. Get all drivers and vehicles
    // 2. Pick one at random
    // 3. Create a booking object with type: 'SOS'
    // 4. Save to bookings array in localStorage
    // 5. Navigate to bookingConfirmed screen, passing the new booking ID to display
    alert("SOS functionality to be implemented.");
}
function renderRideHistory() {
    const rideHistoryList = $('#rideHistoryList');
    rideHistoryList.empty();
    const bookings = getData('bookings');

    if (bookings.length === 0) {
        rideHistoryList.html('<p>No ride history found.</p>');
        return;
    }

    // Loop through bookings and create HTML for each
    bookings.forEach(booking => {
        const isSOS = booking.type === 'SOS';
        const bookingElement = `
            <div class="card mb-2 ${isSOS ? 'border-danger' : ''}">
                <div class="card-body">
                    <h5 class="card-title">${new Date(booking.dateBooked).toLocaleDateString()} ${isSOS ? '– <span class="text-danger">S.O.S.</span>' : ''}</h5>
                    <p class="card-text mb-1">Booking ID: ${booking.id}</p>
                    <p class="card-text mb-1">Driver: ${booking.driverName}</p>
                    <a href="#" class="btn btn-sm btn-primary view-booking" data-booking-id="${booking.id}">View Details</a>
                </div>
            </div>
        `;
        rideHistoryList.append(bookingElement);
    });

    // Add click event to the "View Details" buttons
    $('.view-booking').click(function (e) {
        e.preventDefault();
        const bookingId = $(this).data('booking-id');
        // Navigate to booking confirmed screen for this specific booking
        window.location.hash = `bookingConfirmed?id=${bookingId}`;
    });
}
function renderManagementTables() {
    // Logic to populate the Driver and Vehicle tables on the Manage screen
    console.log("Render management tables to be implemented.");
}

// **ADD MORE FUNCTIONS FOR:**
// - populateDriverDropdown(serviceType)
// - populateVehicleDropdown(serviceType)
// - createBooking(bookingData)
// - createDriver(driverData)
// - exportVehiclesToFile()