import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    Alert,
    TouchableOpacity,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { createOrder } from '../services/api';
import theme from '../styles/theme';

// Update this to your backend URL
const BACKEND_URL = 'http://192.168.1.180:5000';
// For testing on physical device, use your computer's IP:
// const BACKEND_URL = 'http://192.168.1.180:5000';

export default function PaymentScreen({ navigation, route }) {
    const { cart, branch, subtotal, tax, total } = route.params;
    const [processing, setProcessing] = useState(false);

    const paypalUrl = `${BACKEND_URL}/paypal-checkout?total=${total}&subtotal=${subtotal}&tax=${tax}&items=${encodeURIComponent(JSON.stringify(cart))}`;

    const handleWebViewMessage = async (event) => {
        try {
            const message = JSON.parse(event.nativeEvent.data);

            if (message.status === 'COMPLETED') {
                // Payment successful, create order
                await createOrderInBackend(message.paymentId);
            } else if (message.status === 'ERROR') {
                Alert.alert('Error de Pago', 'Hubo un problema con el pago. Intenta nuevamente.');
                setProcessing(false);
            } else if (message.status === 'CANCELLED') {
                Alert.alert('Pago Cancelado', 'El pago fue cancelado.');
                setProcessing(false);
            }
        } catch (error) {
            console.error('Error parsing message:', error);
        }
    };

    const createOrderInBackend = async (paymentId) => {
        try {
            setProcessing(true);

            // Format order data
            const orderData = {
                customerName: 'Cliente App', // In production, get from user profile
                customerPhone: '+1234567890', // In production, get from user profile
                customerEmail: 'customer@email.com', // Optional
                items: cart.map(item => ({
                    menuItem: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    emoji: item.emoji,
                })),
                branch: branch._id,
                branchName: branch.name,
                subtotal,
                tax,
                total,
                paymentId,
            };

            const response = await createOrder(orderData);

            // Navigate to success screen with pickup code
            navigation.replace('OrderConfirmation', {
                pickupCode: response.pickupCode,
                customerName: response.customerName,
                branchName: response.branchName,
                total: response.total,
                branch: branch,
            });
        } catch (error) {
            console.error('Error creating order:', error);
            Alert.alert(
                'Error',
                'No pudimos procesar tu pedido. Por favor contacta soporte.',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.goBack(),
                    },
                ]
            );
        } finally {
            setProcessing(false);
        }
    };

    if (processing) {
        return (
            <View style={styles.processingContainer}>
                <Text style={styles.processingEmoji}>⏳</Text>
                <Text style={styles.processingTitle}>Procesando tu pedido...</Text>
                <Text style={styles.processingText}>Por favor espera un momento</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>💳 Pago Seguro - PayPal</Text>
                <View style={styles.placeholder} />
            </View>

            <WebView
                source={{ uri: paypalUrl }}
                style={styles.webview}
                onMessage={handleWebViewMessage}
                javaScriptEnabled={true}
                domStorageEnabled={true}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        paddingTop: 60,
        paddingBottom: theme.spacing.lg,
        paddingHorizontal: theme.spacing.lg,
        backgroundColor: theme.colors.cardBackground,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: theme.borderRadius.pill,
        backgroundColor: 'rgba(111, 237, 214, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    backButtonText: {
        fontSize: 28,
        color: theme.colors.neonCyan,
        lineHeight: 28,
    },
    placeholder: {
        width: 40,
    },
    headerTitle: {
        ...theme.typography.h3,
        fontSize: 16,
        color: theme.colors.white,
        flex: 1,
        textAlign: 'center',
    },
    webview: {
        flex: 1,
    },
    processingContainer: {
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.lg,
    },
    processingEmoji: {
        fontSize: 80,
        marginBottom: theme.spacing.lg,
    },
    processingTitle: {
        ...theme.typography.h2,
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.sm,
    },
    processingText: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
    },
});
