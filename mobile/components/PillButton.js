import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import theme from '../styles/theme';

export default function PillButton({
    title,
    onPress,
    variant = 'primary', // primary, secondary, outline
    loading = false,
    disabled = false,
    icon = null,
    style = {}
}) {
    const getButtonStyle = () => {
        if (variant === 'outline') {
            return styles.outlineButton;
        }
        return null; // gradient for primary
    };

    const getTextColor = () => {
        if (variant === 'outline') {
            return theme.colors.neonCyan;
        }
        return theme.colors.white;
    };

    if (variant === 'outline') {
        return (
            <TouchableOpacity
                style={[styles.button, getButtonStyle(), style, disabled && styles.disabled]}
                onPress={onPress}
                disabled={disabled || loading}
                activeOpacity={0.7}
            >
                {loading ? (
                    <ActivityIndicator color={getTextColor()} />
                ) : (
                    <>
                        {icon}
                        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
                    </>
                )}
            </TouchableOpacity>
        );
    }

    // Primary/Secondary with gradient
    return (
        <TouchableOpacity
            style={[style, disabled && styles.disabled]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            <LinearGradient
                colors={[theme.colors.gradientStart, theme.colors.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
            >
                {loading ? (
                    <ActivityIndicator color={theme.colors.white} />
                ) : (
                    <>
                        {icon}
                        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
                    </>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.lg,
        borderRadius: theme.borderRadius.pill,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.sm,
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: theme.colors.neonCyan,
    },
    text: {
        ...theme.typography.button,
        color: theme.colors.white,
    },
    disabled: {
        opacity: 0.5,
    },
});
