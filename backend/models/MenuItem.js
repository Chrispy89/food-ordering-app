const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['hamburguesas', 'tacos', 'tortas', 'comida-mexicana', 'comida-internacional', 'combos', 'bebidas', 'postres']
    },
    image: {
        type: String,
        default: ''
    },
    emoji: {
        type: String,
        default: '🍔'
    },
    available: {
        type: Boolean,
        default: true
    },
    popular: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
