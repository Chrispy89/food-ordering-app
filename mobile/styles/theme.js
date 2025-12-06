// Soft neon color palette - beautiful and modern
export const theme = {
    colors: {
        // Primary neon colors (soft, not aggressive)
        neonCyan: '#6FEDD6',
        neonPink: '#FF6B9D',
        neonPurple: '#A78BFA',
        neonYellow: '#FCD34D',
        neonGreen: '#86EFAC',
        neonOrange: '#FFA372',

        // Gradients
        gradientStart: '#6C63FF',
        gradientEnd: '#A78BFA',

        // Neutrals
        background: '#0F0F1E',
        cardBackground: '#1A1A2E',
        white: '#FFFFFF',
        black: '#000000',

        // Text
        textPrimary: '#FFFFFF',
        textSecondary: '#A0A0B8',
        textMuted: '#6B6B89',

        // UI States
        success: '#86EFAC',
        error: '#FF6B9D',
        warning: '#FCD34D',
    },

    borderRadius: {
        pill: 999, // For pill-shaped buttons
        large: 24,
        medium: 16,
        small: 12,
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },

    typography: {
        h1: {
            fontSize: 32,
            fontWeight: '700',
            lineHeight: 40,
        },
        h2: {
            fontSize: 24,
            fontWeight: '700',
            lineHeight: 32,
        },
        h3: {
            fontSize: 20,
            fontWeight: '600',
            lineHeight: 28,
        },
        body: {
            fontSize: 16,
            fontWeight: '400',
            lineHeight: 24,
        },
        caption: {
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 20,
        },
        button: {
            fontSize: 16,
            fontWeight: '600',
            lineHeight: 24,
        },
    },

    shadows: {
        small: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
        },
        medium: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 4,
        },
        large: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.2,
            shadowRadius: 16,
            elevation: 8,
        },
    },
};

export default theme;
