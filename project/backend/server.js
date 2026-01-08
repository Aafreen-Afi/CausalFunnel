const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const Event = require('./models/Event');

const app = express();
const PORT = 5000;

// Middleware
const allowedOrigins = ['http://localhost:3000', 'http://localhost:8080'];
app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) === -1) {
            // For testing, we might want to allow all temporarily if needed, but specific is better
            return callback(null, true); // Fallback to allowing all for assignment ease if origin matches none?
            // Actually, for assignment, let's just return true to reflect origin
        }
        return callback(null, true);
    },
    credentials: true
}));
app.use(bodyParser.json());

// MongoDB Connection
// Removed deprecated options
mongoose.connect('mongodb://127.0.0.1:27017/causalfunnel')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// --- API Endpoints ---

// 1. Receive and store events
app.post('/track', async (req, res) => {
    try {
        console.log('Received track request:', req.body);
        const { session_id, event_type, page_url, timestamp, x, y, ...rest } = req.body;
        
        if (!session_id || !event_type || !page_url) {
            console.error('Missing fields');
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newEventData = {
            session_id,
            event_type,
            page_url,
            timestamp: timestamp || new Date(),
            additional_data: rest
        };

        // Only add coordinates if they are valid numbers
        if (x !== undefined && x !== null && !isNaN(Number(x))) {
            newEventData.x = Number(x);
        }
        if (y !== undefined && y !== null && !isNaN(Number(y))) {
            newEventData.y = Number(y);
        }

        const newEvent = new Event(newEventData);

        await newEvent.save();
        console.log('Event saved');
        res.status(201).json({ message: 'Event tracked' });
    } catch (err) {
        console.error('Error tracking event:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
});

// 2. Fetch list of sessions with event counts
app.get('/sessions', async (req, res) => {
    try {
        const sessions = await Event.aggregate([
            {
                $group: {
                    _id: "$session_id",
                    event_count: { $sum: 1 },
                    start_time: { $min: "$timestamp" },
                    end_time: { $max: "$timestamp" }
                }
            },
            { $sort: { start_time: -1 } } 
        ]);
        res.json(sessions);
    } catch (err) {
        console.error('Error fetching sessions:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
});

// 3. Fetch all events for a specific session
app.get('/sessions/:session_id', async (req, res) => {
    try {
        const { session_id } = req.params;
        const events = await Event.find({ session_id }).sort({ timestamp: 1 });
        res.json(events);
    } catch (err) {
        console.error('Error fetching session details:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
});

// 4. Fetch click data for a page (Heatmap)
app.get('/heatmap', async (req, res) => {
    try {
        const { page_url, session_id } = req.query;
        if (!page_url) {
            return res.status(400).json({ error: 'page_url query param required' });
        }

        const filter = {
            page_url: page_url,
            event_type: 'click',
            x: { $exists: true },
            y: { $exists: true }
        };

        if (session_id) {
            filter.session_id = session_id;
        }

        console.log('Heatmap Filter:', filter); // Debug log

        const events = await Event.find(filter).select('x y timestamp session_id');

        res.json(events);
    } catch (err) {
        console.error('Error fetching heatmap:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
