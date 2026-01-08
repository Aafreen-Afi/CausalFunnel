const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    session_id: { type: String, required: true, index: true },
    event_type: { type: String, required: true },
    page_url: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    x: { type: Number }, // For click events
    y: { type: Number }, // For click events
    additional_data: { type: mongoose.Schema.Types.Mixed }
});

module.exports = mongoose.model('Event', EventSchema);
