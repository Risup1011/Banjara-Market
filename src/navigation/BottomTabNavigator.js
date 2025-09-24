import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, Text, Animated } from 'react-native';
import HomeScreen from '../components/HomeScreen';
import CartScreen from '../components/CartScreen';
import CategoriesScreen from '../components/CategoriesScreen';
import WishlistScreen from '../components/WishlistScreen';
import UserScreen from '../components/UserScreen';

const Tab = createBottomTabNavigator();

// Custom animated icon component
const AnimatedIcon = ({ source, focused, color, size = 22 }) => {
  const scaleValue = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.spring(scaleValue, {
      toValue: focused ? 1.2 : 1,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  }, [focused, scaleValue]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
      <Image
        source={source}
        style={{
          width: size,
          height: size,
          tintColor: color,
          opacity: focused ? 1 : 0.7,
        }}
        resizeMode="contain"
      />
    </Animated.View>
  );
};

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
            <AnimatedIcon
              source={require('../assests/home.png')}
              focused={focused}
              color={color}
              size={22}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <AnimatedIcon
              source={require('../assests/Cart.png')}
              focused={focused}
              color={color}
              size={22}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <AnimatedIcon
              source={require('../assests/categories.png')}
              focused={focused}
              color={color}
              size={32}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <AnimatedIcon
              source={require('../assests/heart.png')}
              focused={focused}
              color={color}
              size={22}
            />
          ),
        }}
      />
      <Tab.Screen
        name="User"
        component={UserScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <AnimatedIcon
              source={require('../assests/user.png')}
              focused={focused}
              color={color}
              size={22}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
