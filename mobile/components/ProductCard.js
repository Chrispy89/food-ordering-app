import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import theme from '../styles/theme';

export default function ProductCard({ item, onAddToCart }) {
    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.95}>
            <View style={styles.emojiContainer}>
                <Text style={styles.emoji}>{item.emoji}</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                    {item.popular && (
                        <View style={styles.popularBadge}>
                            <Text style={styles.popularText}>⭐</Text>
                        </View>
                    )}
                </View>
                <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => onAddToCart(item)}
                activeOpacity={0.7}
            >
                <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.large,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        alignItems: 'center',
        ...theme.shadows.medium,
    },
    emojiContainer: {
        width: 80,
        height: 80,
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.medium,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: theme.spacing.md,
    },
    emoji: {
        fontSize: 48,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
    },
    name: {
        ...theme.typography.h3,
        fontSize: 18,
        color: theme.colors.textPrimary,
        flex: 1,
        marginRight: theme.spacing.xs,
    },
    popularBadge: {
        backgroundColor: theme.colors.neonYellow,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: theme.borderRadius.pill,
    },
    popularText: {
        fontSize: 14,
    },
    description: {
        ...theme.typography.caption,
        fontSize: 13,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.xs,
        lineHeight: 18,
    },
    price: {
        ...theme.typography.h3,
        fontSize: 16,
        color: theme.colors.neonCyan,
        fontWeight: '700',
    },
    addButton: {
        backgroundColor: theme.colors.neonCyan,
        width: 56,
        height: 56,
        borderRadius: theme.borderRadius.pill,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: theme.spacing.sm,
    },
    addButtonText: {
        fontSize: 32,
        color: theme.colors.background,
        fontWeight: '600',
        lineHeight: 32,
    },
});
