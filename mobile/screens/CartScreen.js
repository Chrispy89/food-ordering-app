import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import PillButton from '../components/PillButton';
import theme from '../styles/theme';

export default function CartScreen({ navigation, route }) {
    const [cart, setCart] = useState(route.params?.cart || []);

    useEffect(() => {
        // Update cart from params if changed
        if (route.params?.cart) {
            setCart(route.params.cart);
        }
    }, [route.params?.cart]);

    const updateQuantity = (itemId, change) => {
        const newCart = cart.map(item => {
            if (item._id === itemId) {
                const newQuantity = item.quantity + change;
                return { ...item, quantity: Math.max(0, newQuantity) };
            }
            return item;
        }).filter(item => item.quantity > 0);

        setCart(newCart);
        if (route.params?.setCart) {
            route.params.setCart(newCart);
        }
    };

    const removeItem = (itemId) => {
        const newCart = cart.filter(item => item._id !== itemId);
        setCart(newCart);
        if (route.params?.setCart) {
            route.params.setCart(newCart);
        }
    };

    const calculateTotals = () => {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.10; // 10% tax
        const total = subtotal + tax;
        return { subtotal, tax, total };
    };

    const { subtotal, tax, total } = calculateTotals();

    const proceedToCheckout = () => {
        if (cart.length > 0) {
            navigation.navigate('BranchSelection', { cart, setCart, subtotal, tax, total });
        }
    };

    if (cart.length === 0) {
        return (
            <View style={styles.container}>
                <StatusBar barStyle="light-content" />
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyEmoji}>🍽️</Text>
                    <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
                    <Text style={styles.emptyText}>Agrega algunos platillos deliciosos</Text>
                    <PillButton
                        title="Ver Menú"
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    />
                </View>
            </View>
        );
    }

    const renderItem = ({ item }) => (
        <View style={styles.cartItem}>
            <View style={styles.itemEmoji}>
                <Text style={styles.emoji}>{item.emoji}</Text>
            </View>

            <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>

                <View style={styles.quantityControl}>
                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item._id, -1)}
                    >
                        <Text style={styles.quantityButtonText}>−</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantity}>{item.quantity}</Text>

                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item._id, 1)}
                    >
                        <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeItem(item._id)}
            >
                <Text style={styles.removeButtonText}>×</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🛍️ Mi Carrito</Text>
                <View style={{ width: 30 }} />
            </View>

            <FlatList
                data={cart}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
            />

            <View style={styles.footer}>
                <View style={styles.totalsContainer}>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Subtotal:</Text>
                        <Text style={styles.totalValue}>${subtotal.toFixed(2)}</Text>
                    </View>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Impuestos (10%):</Text>
                        <Text style={styles.totalValue}>${tax.toFixed(2)}</Text>
                    </View>
                    <View style={[styles.totalRow, styles.totalRowFinal]}>
                        <Text style={styles.totalLabelFinal}>Total:</Text>
                        <Text style={styles.totalValueFinal}>${total.toFixed(2)}</Text>
                    </View>
                </View>

                <PillButton
                    title="Continuar"
                    onPress={proceedToCheckout}
                    disabled={cart.length === 0}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        paddingTop: theme.spacing.xl + 20,
        paddingBottom: theme.spacing.lg,
        paddingHorizontal: theme.spacing.lg,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.colors.cardBackground,
    },
    backArrow: {
        fontSize: 30,
        color: theme.colors.white,
    },
    headerTitle: {
        ...theme.typography.h2,
        color: theme.colors.white,
    },
    listContent: {
        padding: theme.spacing.lg,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.large,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        ...theme.shadows.medium,
    },
    itemEmoji: {
        width: 60,
        height: 60,
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.medium,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emoji: {
        fontSize: 32,
    },
    itemDetails: {
        flex: 1,
        marginLeft: theme.spacing.md,
        justifyContent: 'space-between',
    },
    itemName: {
        ...theme.typography.h3,
        color: theme.colors.textPrimary,
        fontSize: 16,
    },
    itemPrice: {
        ...theme.typography.caption,
        color: theme.colors.neonCyan,
        fontWeight: '700',
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.sm,
    },
    quantityButton: {
        width: 32,
        height: 32,
        borderRadius: theme.borderRadius.pill,
        backgroundColor: theme.colors.neonCyan,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityButtonText: {
        fontSize: 20,
        fontWeight: '700',
        color: theme.colors.background,
    },
    quantity: {
        ...theme.typography.body,
        color: theme.colors.white,
        fontWeight: '700',
        minWidth: 30,
        textAlign: 'center',
    },
    removeButton: {
        padding: theme.spacing.sm,
    },
    removeButtonText: {
        fontSize: 28,
        color: theme.colors.neonPink,
        fontWeight: '300',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.lg,
    },
    emptyEmoji: {
        fontSize: 80,
        marginBottom: theme.spacing.lg,
    },
    emptyTitle: {
        ...theme.typography.h2,
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.sm,
    },
    emptyText: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xl,
    },
    backButton: {
        marginTop: theme.spacing.lg,
    },
    footer: {
        backgroundColor: theme.colors.cardBackground,
        padding: theme.spacing.lg,
        paddingBottom: theme.spacing.xl,
        borderTopLeftRadius: theme.borderRadius.large,
        borderTopRightRadius: theme.borderRadius.large,
        ...theme.shadows.large,
    },
    totalsContainer: {
        marginBottom: theme.spacing.lg,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.sm,
    },
    totalLabel: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
    },
    totalValue: {
        ...theme.typography.body,
        color: theme.colors.textPrimary,
        fontWeight: '600',
    },
    totalRowFinal: {
        marginTop: theme.spacing.md,
        paddingTop: theme.spacing.md,
        borderTopWidth: 2,
        borderTopColor: theme.colors.neonCyan,
    },
    totalLabelFinal: {
        ...theme.typography.h3,
        color: theme.colors.textPrimary,
    },
    totalValueFinal: {
        ...theme.typography.h3,
        color: theme.colors.neonCyan,
        fontWeight: '700',
    },
});
