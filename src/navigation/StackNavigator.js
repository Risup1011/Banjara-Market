import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabNavigator from './BottomTabNavigator';
import CategoryProductsScreen from '../components/CategoryProductsScreen';
import OrdersScreen from '../components/OrdersScreen';

const Stack = createStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      <Stack.Screen 
        name="CategoryProducts" 
        component={CategoryProductsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="Orders" 
        component={OrdersScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
