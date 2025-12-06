require('dotenv').config();
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const Branch = require('./models/Branch');

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const menuItems = [
    // Hamburguesas
    { name: 'Classic Burger', description: 'Hamburguesa clásica con lechuga, tomate y cebolla', price: 8.99, category: 'hamburguesas', emoji: '🍔', popular: true },
    { name: 'Cheeseburger', description: 'Hamburguesa con queso cheddar derretido', price: 9.99, category: 'hamburguesas', emoji: '🍔' },
    { name: 'Bacon Burger', description: 'Hamburguesa con tocino crujiente', price: 11.99, category: 'hamburguesas', emoji: '🍔', popular: true },
    { name: 'Double Burger', description: 'Doble carne, doble sabor', price: 13.99, category: 'hamburguesas', emoji: '🍔' },
    { name: 'Veggie Burger', description: 'Hamburguesa vegetariana con quinoa', price: 9.99, category: 'hamburguesas', emoji: '🥬' },

    // Tacos
    { name: 'Tacos de Carne Asada', description: 'Tacos con carne asada, cilantro y cebolla', price: 7.99, category: 'tacos', emoji: '🌮', popular: true },
    { name: 'Tacos al Pastor', description: 'Tacos al pastor con piña', price: 8.99, category: 'tacos', emoji: '🌮', popular: true },
    { name: 'Tacos de Pollo', description: 'Tacos de pollo marinado', price: 7.49, category: 'tacos', emoji: '🌮' },
    { name: 'Tacos de Pescado', description: 'Tacos de pescado estilo Baja', price: 9.99, category: 'tacos', emoji: '🐟' },
    { name: 'Tacos Vegetarianos', description: 'Tacos de vegetales asados', price: 6.99, category: 'tacos', emoji: '🥗' },

    // Tortas
    { name: 'Torta Cubana', description: 'Torta con jamón, salchicha, queso y aguacate', price: 10.99, category: 'tortas', emoji: '🥖', popular: true },
    { name: 'Torta de Milanesa', description: 'Torta con milanesa de res', price: 9.99, category: 'tortas', emoji: '🥖' },
    { name: 'Torta Ahogada', description: 'Torta bañada en salsa de chile', price: 11.99, category: 'tortas', emoji: '🥖' },

    // Comida Mexicana
    { name: 'Enchiladas Verdes', description: 'Enchiladas con salsa verde y crema', price: 12.99, category: 'comida-mexicana', emoji: '🫔', popular: true },
    { name: 'Quesadillas', description: 'Quesadillas de queso con opción de carne', price: 8.99, category: 'comida-mexicana', emoji: '🧀' },
    { name: 'Burritos', description: 'Burritos gigantes de carne o pollo', price: 11.99, category: 'comida-mexicana', emoji: '🌯', popular: true },
    { name: 'Nachos Supreme', description: 'Nachos con queso, carne, guacamole y crema', price: 10.99, category: 'comida-mexicana', emoji: '🧀' },

    // Comida Internacional
    { name: 'Pizza Pepperoni', description: 'Pizza italiana con pepperoni', price: 14.99, category: 'comida-internacional', emoji: '🍕', popular: true },
    { name: 'Sushi Roll', description: 'Roll de sushi California', price: 12.99, category: 'comida-internacional', emoji: '🍣' },
    { name: 'Pad Thai', description: 'Fideos tailandeses con camarones', price: 13.99, category: 'comida-internacional', emoji: '🍜' },
    { name: 'Pasta Carbonara', description: 'Pasta italiana con salsa carbonara', price: 12.99, category: 'comida-internacional', emoji: '🍝' },

    // Combos
    { name: 'Combo Burger', description: 'Hamburguesa + papas + bebida', price: 13.99, category: 'combos', emoji: '🍔', popular: true },
    { name: 'Combo Tacos', description: '3 tacos + arroz + frijoles + bebida', price: 12.99, category: 'combos', emoji: '🌮', popular: true },
    { name: 'Combo Familiar', description: '2 hamburguesas + 2 órdenes de papas + 2 bebidas', price: 24.99, category: 'combos', emoji: '🍔' },
    { name: 'Combo Kids', description: 'Mini hamburguesa + papas + jugo + juguete', price: 7.99, category: 'combos', emoji: '🎁' },

    // Bebidas
    { name: 'Coca-Cola', description: 'Refresco clásico', price: 2.99, category: 'bebidas', emoji: '🥤' },
    { name: 'Agua Fresca', description: 'Agua de horchata o jamaica', price: 3.49, category: 'bebidas', emoji: '🥤', popular: true },
    { name: 'Café Americano', description: 'Café recién hecho', price: 2.49, category: 'bebidas', emoji: '☕' },
    { name: 'Smoothie', description: 'Smoothie de frutas naturales', price: 4.99, category: 'bebidas', emoji: '🥤' },
    { name: 'Cerveza', description: 'Cerveza nacional o importada', price: 4.49, category: 'bebidas', emoji: '🍺' },

    // Postres
    { name: 'Churros', description: 'Churros con azúcar y canela', price: 5.99, category: 'postres', emoji: '🥨', popular: true },
    { name: 'Flan', description: 'Flan casero de vainilla', price: 4.99, category: 'postres', emoji: '🍮' },
    { name: 'Helado', description: 'Helado de vainilla o chocolate', price: 3.99, category: 'postres', emoji: '🍦' },
    { name: 'Pay de Manzana', description: 'Pay de manzana caliente', price: 5.49, category: 'postres', emoji: '🥧' }
];

const branches = [
    {
        name: 'Sucursal Centro',
        address: 'Av. Juárez 123, Centro',
        city: 'Ciudad de México',
        phone: '+52 55 1234 5678',
        location: {
            type: 'Point',
            coordinates: [-99.1332, 19.4326] // CDMX Centro
        }
    },
    {
        name: 'Sucursal Roma',
        address: 'Calle Orizaba 45, Roma Norte',
        city: 'Ciudad de México',
        phone: '+52 55 2345 6789',
        location: {
            type: 'Point',
            coordinates: [-99.1620, 19.4200] // Roma Norte
        }
    },
    {
        name: 'Sucursal Polanco',
        address: 'Av. Presidente Masaryk 234, Polanco',
        city: 'Ciudad de México',
        phone: '+52 55 3456 7890',
        location: {
            type: 'Point',
            coordinates: [-99.1986, 19.4338] // Polanco
        }
    },
    {
        name: 'Sucursal Santa Fe',
        address: 'Centro Comercial Santa Fe, Local 123',
        city: 'Ciudad de México',
        phone: '+52 55 4567 8901',
        location: {
            type: 'Point',
            coordinates: [-99.2577, 19.3593] // Santa Fe
        }
    },
    {
        name: 'Sucursal Coyoacán',
        address: 'Av. Miguel Ángel de Quevedo 567',
        city: 'Ciudad de México',
        phone: '+52 55 5678 9012',
        location: {
            type: 'Point',
            coordinates: [-99.1619, 19.3500] // Coyoacán
        }
    }
];

async function seedDatabase() {
    try {
        // Clear existing data
        await MenuItem.deleteMany({});
        await Branch.deleteMany({});
        console.log('🗑️  Base de datos limpiada');

        // Insert menu items
        await MenuItem.insertMany(menuItems);
        console.log(`✅ ${menuItems.length} items del menú insertados`);

        // Insert branches
        await Branch.insertMany(branches);
        console.log(`✅ ${branches.length} sucursales insertadas`);

        console.log('🎉 Base de datos poblada exitosamente!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

seedDatabase();
