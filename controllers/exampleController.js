const { getIO } = require('../config/socket');

/**
 * Example Controller
 * Demonstrates how to use Socket.IO in controllers
 */

/**
 * Get status endpoint
 * Returns a simple OK message
 */
const getStatus = (req, res) => {
    try {
        res.json({ message: "OK" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Example function that emits a Socket.IO event
 * This demonstrates how to use getIO() in controllers
 */
const emitExampleEvent = (req, res) => {
    try {
        const io = getIO();
        const data = req.body;

        // Emit event to all connected clients
        io.emit('exampleEvent', {
            message: 'Event from controller',
            data: data,
            timestamp: new Date()
        });

        res.json({
            success: true,
            message: 'Event emitted successfully'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/**
 * Example function that emits to a specific room
 */
const emitToRoom = (req, res) => {
    try {
        const io = getIO();
        const { room, message } = req.body;

        if (!room) {
            return res.status(400).json({ error: 'Room name is required' });
        }

        // Emit event to specific room
        io.to(room).emit('roomMessage', {
            message: message || 'Message to room',
            timestamp: new Date()
        });

        res.json({
            success: true,
            message: `Event emitted to room: ${room}`
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getStatus,
    emitExampleEvent,
    emitToRoom
};
