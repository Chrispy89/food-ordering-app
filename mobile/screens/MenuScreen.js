import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import ProductCard from '../components/ProductCard';
import { getMenu, getCategories } from '../services/api';
import theme from '../styles/theme';

export default function MenuScreen({ navigation, route }) {
    const [menuItems, setMenuItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState(route.params?.cart || []);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        setCartCount(count);
    }, [cart]);

    const loadData = async () => {
        try {
            setLoading(true);
            const [items, cats] = await Promise.all([
                getMenu(),
                getCategories()
            ]);
            setMenuItems(items);
            setCategories(cats);
        } catch (error) {
            console.error('Error loading menu:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterByCategory = async (category) => {
        try {
            setLoading(true);
            setSelectedCategory(category);
            const items = await getMenu(category);
            setMenuItems(items);
        } catch (error) {
            console.error('Error filtering menu:', error);
        } finally {
            setLoading(false);
        }
    };

    const showAllItems = async () => {
        setSelectedCategory(null);
        loadData();
    };

    const addToCart = (item) => {
        const existingItem = cart.find(i => i._id === item._id);
        let newCart;

        if (existingItem) {
            newCart = cart.map(i =>
                i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
            );
        } else {
            newCart = [...cart, { ...item, quantity: 1 }];
        }

        setCart(newCart);
    };

    const getCategoryName = (cat) => {
        const names = {
            'hamburguesas': '🍔 Hamburguesas',
            'tacos': '🌮 Tacos',
            'tortas': '🥖 Tortas',
            'comida-mexicana': '🇲🇽 Mexicana',
            'comida-internacional': '🌍 Internacional',
            'combos': '🎁 Combos',
            'bebidas': '🥤 Bebidas',
            'postres': '🍰 Postres',
        };
        return names[cat] || cat;
    };

    const goToCart = () => {
        navigation.navigate('Cart', { cart, setCart });
    };

    if (loading && menuItems.length === 0) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.neonCyan} />
                <Text style={styles.loadingText}>Cargando menú...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header with gradient */}
            <LinearGradient
                colors={[theme.colors.gradientStart, theme.colors.gradientEnd]}
                style={styles.header}
            >
                <Text style={styles.headerTitle}>🍽️ Menú Delicioso</Text>
                <TouchableOpacity style={styles.cartButton} onPress={goToCart}>
                    <Text style={styles.tacoEmoji}>🌮</Text>
                    {cartCount > 0 && (
                        <View style={styles.cartBadge}>
                            <Text style={styles.cartBadgeText}>{cartCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </LinearGradient>

            {/* Category filters */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoryScroll}
                contentContainerStyle={styles.categoryContainer}
            >
                <TouchableOpacity
                    style={[styles.categoryChip, !selectedCategory && styles.categoryChipActive]}
                    onPress={showAllItems}
                >
                    <Text style={[styles.categoryText, !selectedCategory && styles.categoryTextActive]}>
                        Todos
                    </Text>
                </TouchableOpacity>

                {categories.map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
                        onPress={() => filterByCategory(cat)}
                    >
                        <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>
                            {getCategoryName(cat)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Menu items */}
            <FlatList
                data={menuItems}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <ProductCard item={item} onAddToCart={addToCart} />
                )}
                contentContainerStyle={styles.menuList}
                showsVerticalScrollIndicator={false}
            />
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
        paddingTop: 60,
        paddingBottom: theme.spacing.lg,
        paddingHorizontal: theme.spacing.lg,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        ...theme.typography.h1,
        fontSize: 28,
        color: theme.colors.white,
        flex: 1,
    },
    cartButton: {
        position: 'relative',
    },
    tacoEmoji: {
        fontSize: 40,
    },
    cartBadge: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: theme.colors.neonPink,
        borderRadius: theme.borderRadius.pill,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 6,
    },
    cartBadgeText: {
        color: theme.colors.white,
        fontSize: 12,
        fontWeight: '700',
    },
    categoryScroll: {
        flexGrow: 0,
        flexShrink: 0,
    },
    categoryContainer: {
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        paddingRight: theme.spacing.xl,
    },
    categoryChip: {
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        borderRadius: theme.borderRadius.pill,
        backgroundColor: theme.colors.cardBackground,
        marginRight: theme.spacing.sm,
    },
    categoryChipActive: {
        backgroundColor: theme.colors.neonCyan,
    },
    categoryText: {
        ...theme.typography.caption,
        color: theme.colors.textSecondary,
        fontWeight: '600',
    },
    categoryTextActive: {
        color: theme.colors.background,
    },
    menuList: {
        padding: theme.spacing.md,
    },
});
