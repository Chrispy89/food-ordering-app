import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import PillButton from '../components/PillButton';
import theme from '../styles/theme';

export default function OrderConfirmationScreen({ navigation, route }) {
    const { pickupCode, customerName, branchName, total, branch } = route.params;

    const goToHome = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'Menu' }],
        });
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <LinearGradient
                colors={[theme.colors.gradientStart, theme.colors.gradientEnd]}
                style={styles.successHeader}
            >
                <Text style={styles.successEmoji}>✅</Text>
                <Text style={styles.successTitle}>¡Pedido Confirmado!</Text>
                <Text style={styles.successText}>Tu pago fue procesado exitosamente</Text>
            </LinearGradient>

            <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
                {/* Pickup Code Card */}
                <View style={styles.codeCard}>
                    <Text style={styles.codeLabel}>Tu Código de Recogida</Text>
                    <View style={styles.codeContainer}>
                        <Text style={styles.codeText}>{pickupCode}</Text>
                    </View>
                    <Text style={styles.codeInstruction}>
                        Muestra este código al personal en el mostrador
                    </Text>
                </View>

                {/* Customer Info Card */}
                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>👤 Nombre:</Text>
                        <Text style={styles.infoValue}>{customerName}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>📍 Sucursal:</Text>
                        <Text style={styles.infoValue}>{branchName}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>📞 Teléfono:</Text>
                        <Text style={styles.infoValue}>{branch.phone}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>🕒 Horario:</Text>
                        <Text style={styles.infoValue}>{branch.openHours}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>💰 Total Pagado:</Text>
                        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                    </View>
                </View>

                {/* Instructions Card */}
                <View style={styles.instructionsCard}>
                    <Text style={styles.instructionsTitle}>📋 Instrucciones</Text>
                    <Text style={styles.instructionsText}>
                        1. Visita la sucursal seleccionada{'\n'}
                        2. Proporciona tu nombre y código de recogida{'\n'}
                        3. El personal buscará tu pedido en el sistema{'\n'}
                        4. ¡Disfruta tu comida!
                    </Text>
                </View>

                <PillButton
                    title="Volver al Menú"
                    onPress={goToHome}
                    style={styles.homeButton}
                />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    successHeader: {
        paddingTop: theme.spacing.xl + 20,
        paddingBottom: theme.spacing.xl,
        alignItems: 'center',
    },
    successEmoji: {
        fontSize: 80,
        marginBottom: theme.spacing.md,
    },
    successTitle: {
        ...theme.typography.h1,
        color: theme.colors.white,
        marginBottom: theme.spacing.sm,
    },
    successText: {
        ...theme.typography.body,
        color: theme.colors.white,
        opacity: 0.9,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: theme.spacing.lg,
    },
    codeCard: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.large,
        padding: theme.spacing.xl,
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
        ...theme.shadows.large,
    },
    codeLabel: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.md,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    codeContainer: {
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.medium,
        paddingVertical: theme.spacing.lg,
        paddingHorizontal: theme.spacing.xl,
        marginBottom: theme.spacing.md,
        borderWidth: 2,
        borderColor: theme.colors.neonCyan,
    },
    codeText: {
        fontSize: 48,
        fontWeight: '700',
        color: theme.colors.neonCyan,
        letterSpacing: 8,
    },
    codeInstruction: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
        textAlign: 'center',
    },
    infoCard: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.large,
        padding: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
        ...theme.shadows.medium,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: theme.spacing.sm,
    },
    infoLabel: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        flex: 1,
    },
    infoValue: {
        ...theme.typography.body,
        color: theme.colors.textPrimary,
        fontWeight: '600',
        flex: 2,
        textAlign: 'right',
    },
    totalValue: {
        ...theme.typography.h3,
        color: theme.colors.neonCyan,
        fontWeight: '700',
        flex: 2,
        textAlign: 'right',
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.textMuted + '30',
        marginVertical: theme.spacing.xs,
    },
    instructionsCard: {
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.large,
        padding: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.neonYellow,
    },
    instructionsTitle: {
        ...theme.typography.h3,
        color: theme.colors.neonYellow,
        marginBottom: theme.spacing.md,
    },
    instructionsText: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        lineHeight: 24,
    },
    homeButton: {
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.xl,
    },
});
