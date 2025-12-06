import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
    Alert,
} from 'react-native';
import PillButton from '../components/PillButton';
import { getAllBranches } from '../services/api';
import { getCurrentLocation, sortBranchesByDistance, formatDistance } from '../utils/geolocation';
import theme from '../styles/theme';

export default function BranchSelectionScreen({ navigation, route }) {
    const { cart, subtotal, tax, total } = route.params;
    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBranch, setSelectedBranch] = useState(null);
    const [userLocation, setUserLocation] = useState(null);

    useEffect(() => {
        loadBranches();
    }, []);

    const loadBranches = async () => {
        try {
            setLoading(true);

            // Get user location
            try {
                const location = await getCurrentLocation();
                setUserLocation(location);
            } catch (locError) {
                console.log('Location permission denied or error:', locError);
                Alert.alert(
                    'Ubicación no disponible',
                    'No pudimos obtener tu ubicación. Mostrando todas las sucursales.',
                    [{ text: 'OK' }]
                );
            }

            // Get all branches
            const branchData = await getAllBranches();

            // Sort by distance if we have user location
            if (userLocation) {
                const sorted = sortBranchesByDistance(
                    branchData,
                    userLocation.latitude,
                    userLocation.longitude
                );
                setBranches(sorted);
            } else {
                setBranches(branchData);
            }
        } catch (error) {
            console.error('Error loading branches:', error);
            Alert.alert('Error', 'No pudimos cargar las sucursales');
        } finally {
            setLoading(false);
        }
    };

    const selectBranch = (branch) => {
        setSelectedBranch(branch);
    };

    const proceedToPayment = () => {
        if (!selectedBranch) {
            Alert.alert('Selecciona una sucursal', 'Por favor selecciona dónde recoger tu pedido');
            return;
        }

        navigation.navigate('Payment', {
            cart,
            branch: selectedBranch,
            subtotal,
            tax,
            total,
        });
    };

    const renderBranch = ({ item }) => {
        const isSelected = selectedBranch?._id === item._id;

        return (
            <TouchableOpacity
                style={[styles.branchCard, isSelected && styles.branchCardSelected]}
                onPress={() => selectBranch(item)}
                activeOpacity={0.7}
            >
                <View style={styles.branchHeader}>
                    <View>
                        <Text style={styles.branchName}>{item.name}</Text>
                        <Text style={styles.branchCity}>{item.city}</Text>
                    </View>
                    {item.distance && (
                        <View style={styles.distanceBadge}>
                            <Text style={styles.distanceText}>
                                📍 {formatDistance(item.distance)}
                            </Text>
                        </View>
                    )}
                </View>

                <Text style={styles.branchAddress}>{item.address}</Text>
                <Text style={styles.branchPhone}>📞 {item.phone}</Text>
                <Text style={styles.branchHours}>🕒 {item.openHours}</Text>

                {isSelected && (
                    <View style={styles.selectedIndicator}>
                        <Text style={styles.selectedText}>✓ Seleccionada</Text>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.neonCyan} />
                <Text style={styles.loadingText}>Buscando sucursales cercanas...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>📍 Seleccionar Sucursal</Text>
                <View style={{ width: 30 }} />
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>Pickup - Recoger en Sucursal</Text>
                <Text style={styles.infoText}>Selecciona dónde quieres recoger tu pedido</Text>
            </View>

            <FlatList
                data={branches}
                keyExtractor={(item) => item._id}
                renderItem={renderBranch}
                contentContainerStyle={styles.listContent}
            />

            <View style={styles.footer}>
                <PillButton
                    title="Continuar al Pago"
                    onPress={proceedToPayment}
                    disabled={!selectedBranch}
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
    loadingContainer: {
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingText: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.md,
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
        fontSize: 20,
    },
    infoCard: {
        margin: theme.spacing.lg,
        padding: theme.spacing.lg,
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.large,
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.neonCyan,
    },
    infoTitle: {
        ...theme.typography.h3,
        color: theme.colors.neonCyan,
        marginBottom: theme.spacing.xs,
    },
    infoText: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
    },
    listContent: {
        padding: theme.spacing.lg,
        paddingTop: 0,
    },
    branchCard: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.large,
        padding: theme.spacing.lg,
        marginBottom: theme.spacing.md,
        borderWidth: 2,
        borderColor: 'transparent',
        ...theme.shadows.medium,
    },
    branchCardSelected: {
        borderColor: theme.colors.neonCyan,
        backgroundColor: theme.colors.background,
    },
    branchHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: theme.spacing.sm,
    },
    branchName: {
        ...theme.typography.h3,
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.xs / 2,
    },
    branchCity: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
    },
    distanceBadge: {
        backgroundColor: theme.colors.neonCyan,
        paddingVertical: 4,
        paddingHorizontal: theme.spacing.sm,
        borderRadius: theme.borderRadius.pill,
    },
    distanceText: {
        fontSize: 12,
        fontWeight: '700',
        color: theme.colors.background,
    },
    branchAddress: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
    },
    branchPhone: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
    },
    branchHours: {
        ...theme.typography.caption,
        color: theme.colors.neonGreen,
    },
    selectedIndicator: {
        marginTop: theme.spacing.md,
        paddingTop: theme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: theme.colors.neonCyan + '40',
    },
    selectedText: {
        ...theme.typography.button,
        color: theme.colors.neonCyan,
        textAlign: 'center',
    },
    footer: {
        backgroundColor: theme.colors.cardBackground,
        padding: theme.spacing.lg,
        paddingBottom: theme.spacing.xl,
        borderTopLeftRadius: theme.borderRadius.large,
        borderTopRightRadius: theme.borderRadius.large,
        ...theme.shadows.large,
    },
});
