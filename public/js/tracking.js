document.addEventListener('DOMContentLoaded', function () {
    // Check if Firebase is initialized
    if (typeof firebase === 'undefined') {
        console.error('Firebase is not loaded. Make sure you have included the Firebase SDKs.');
        return;
    }

    const db = firebase.database();
    const trackingForm = document.getElementById('tracking-form');
    const trackingNumberInput = document.getElementById('tracking-number');
    const trackingResultsContainer = document.getElementById('tracking-results');

    trackingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const trackingNumber = trackingNumberInput.value.trim();

        if (trackingNumber) {
            fetchTrackingData(trackingNumber);
        }
    });

    function fetchTrackingData(trackingNumber) {
        const shipmentRef = db.ref('shipments/' + trackingNumber);
        shipmentRef.on('value', (snapshot) => {
            const data = snapshot.val();
            if (data) {
                displayTrackingData(data);
            } else {
                displayNotFoundError();
            }
        }, (error) => {
            console.error('Error fetching tracking data:', error);
            displayError('Error fetching data. Please try again later.');
        });
    }

    function displayTrackingData(data) {
        let html = '<h3>Tracking Details</h3>';
        html += `<p><strong>Status:</strong> ${data.status}</p>`;
        html += '<p><strong>History:</strong></p><ul>';
        data.history.forEach(record => {
            html += `<li>${record.date} - ${record.location}: ${record.status}</li>`;
        });
        html += '</ul>';
        trackingResultsContainer.innerHTML = html;
    }

    function displayNotFoundError() {
        trackingResultsContainer.innerHTML = '<p>Tracking number not found. Please check the number and try again.</p>';
    }

    function displayError(message) {
        trackingResultsContainer.innerHTML = `<p>${message}</p>`;
    }
});