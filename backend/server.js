require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const MenuItem = require('./models/MenuItem');
const Branch = require('./models/Branch');
const Order = require('./models/Order');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('✅ MongoDB conectado'))
    .catch(err => console.error('❌ Error de MongoDB:', err));

// ========== ROUTES ==========

// Get all menu items or by category
app.get('/api/menu', async (req, res) => {
    try {
        const { category } = req.query;
        const filter = category ? { category, available: true } : { available: true };
        const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get menu categories
app.get('/api/menu/categories', async (req, res) => {
    try {
        const categories = await MenuItem.distinct('category');
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all branches
app.get('/api/branches', async (req, res) => {
    try {
        const branches = await Branch.find({ active: true });
        res.json(branches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get nearby branches
app.get('/api/branches/nearby', async (req, res) => {
    try {
        const { lat, lng, maxDistance = 10000 } = req.query; // maxDistance in meters (default 10km)

        if (!lat || !lng) {
            return res.status(400).json({ error: 'Latitude and longitude required' });
        }

        const branches = await Branch.find({
            active: true,
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: parseInt(maxDistance)
                }
            }
        });

        res.json(branches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Generate unique pickup code
function generatePickupCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Create order
app.post('/api/orders', async (req, res) => {
    try {
        const { customerName, customerPhone, customerEmail, items, branch, subtotal, tax, total, paymentId } = req.body;

        // Generate unique pickup code
        let pickupCode;
        let isUnique = false;
        while (!isUnique) {
            pickupCode = generatePickupCode();
            const existing = await Order.findOne({ pickupCode });
            if (!existing) isUnique = true;
        }

        // Get branch details
        const branchData = await Branch.findById(branch);
        if (!branchData) {
            return res.status(404).json({ error: 'Branch not found' });
        }

        const order = new Order({
            customerName,
            customerPhone,
            customerEmail,
            items,
            branch,
            branchName: branchData.name,
            subtotal,
            tax,
            total,
            pickupCode,
            paymentId,
            paymentStatus: 'completed',
            orderStatus: 'pending'
        });

        await order.save();

        res.json({
            success: true,
            pickupCode,
            orderId: order._id,
            customerName,
            branchName: branchData.name,
            total
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get order by pickup code (for staff lookup)
app.get('/api/orders/:pickupCode', async (req, res) => {
    try {
        const order = await Order.findOne({ pickupCode: req.params.pickupCode })
            .populate('branch');

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Serve PayPal checkout page
app.get('/paypal-checkout', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'paypal-checkout.html'));
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Food Ordering API is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📍 API: http://localhost:${PORT}/api`);
    console.log(`💳 PayPal: http://localhost:${PORT}/paypal-checkout`);
});
