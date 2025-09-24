import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, Text } from 'react-native';
import HomeScreen from '../components/HomeScreen';
import CartScreen from '../components/CartScreen';
import CategoriesScreen from '../components/CategoriesScreen';
import WishlistScreen from '../components/WishlistScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          // backgroundColor: 'rgb(255, 253, 208)',
          borderTopColor: '#8B4513',
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 12,
          paddingTop: 12,
          paddingHorizontal: 10,
        },
        tabBarActiveTintColor: '#8B4513',
        tabBarInactiveTintColor: '#8B4513',
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Image
              source={require('../assests/home.png')}
              style={{
                width: 22,
                height: 22,
                tintColor: color,
                opacity: focused ? 1 : 0.7,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Image
              source={require('../assests/Cart.png')}
              style={{
                width: 22,
                height: 22,
                tintColor: color,
                opacity: focused ? 1 : 0.7,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Image
              source={require('../assests/categories.png')}
              style={{
                width: 32,
                height: 32,
                tintColor: color,
                opacity: focused ? 1 : 0.7,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Image
              source={require('../assests/heart.png')}
              style={{
                width: 22,
                height: 22,
                tintColor: color,
                opacity: focused ? 1 : 0.7,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
