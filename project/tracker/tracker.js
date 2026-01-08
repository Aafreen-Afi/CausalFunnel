(function() {
    const API_URL = 'http://localhost:5000/track';

    // Helper to generate a simple UUID
    function generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    // Generate a new Session ID every time the page loads (per user request)
    let sessionId = generateUUID();
    console.log('New Session Started:', sessionId);

    function sendEvent(eventType, additionalData = {}) {
        const payload = {
            session_id: sessionId,
            event_type: eventType,
            page_url: window.location.href,
            timestamp: new Date().toISOString(),
            ...additionalData
        };

        // Use sendBeacon if available for better reliability on unload, else fetch
        if (navigator.sendBeacon) {
            const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
            navigator.sendBeacon(API_URL, blob);
        } else {
            fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
        }
    }

    // Track Page View
    sendEvent('page_view');

    // Track Clicks
    document.addEventListener('click', function(event) {
        const x = event.pageX;
        const y = event.pageY;
        
        sendEvent('click', {
            x: x,
            y: y
        });
    });
})();
