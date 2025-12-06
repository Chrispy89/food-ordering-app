import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import MenuScreen from './screens/MenuScreen';
import CartScreen from './screens/CartScreen';
import BranchSelectionScreen from './screens/BranchSelectionScreen';
import PaymentScreen from './screens/PaymentScreen';
import OrderConfirmationScreen from './screens/OrderConfirmationScreen';

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Menu"
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: '#0F0F1E' },
                }}
            >
                <Stack.Screen name="Menu" component={MenuScreen} />
                <Stack.Screen name="Cart" component={CartScreen} />
                <Stack.Screen name="BranchSelection" component={BranchSelectionScreen} />
                <Stack.Screen name="Payment" component={PaymentScreen} />
                <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
