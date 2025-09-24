import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
  TextInput,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePopup } from '../hooks/usePopup';
import ProductCard from './ProductCard';

const HomeScreen = ({ navigation }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [searchText, setSearchText] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [wishlistItems, setWishlistItems] = useState(new Set());
  const [cartItems, setCartItems] = useState(new Set());
  const [isLogoRotated, setIsLogoRotated] = useState(false);
  const sidebarAnimation = useState(new Animated.Value(-300))[0];
  const logoRotation = useState(new Animated.Value(0))[0];
  const { showConfirm, showAlert } = usePopup();

  const toggleSidebar = () => {
    // Sidebar functionality removed - screens deleted
  };

  const handleLogoPress = () => {
    const toValue = isLogoRotated ? 0 : 1;
    setIsLogoRotated(!isLogoRotated);
    
    Animated.timing(logoRotation, {
      toValue: toValue,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const handleLogout = () => {
    showConfirm(
      'Logout',
      'Are you sure you want to logout?',
      () => {
        // Handle logout logic here
        console.log('User confirmed logout');
        // Navigate to login screen
        if (navigation && navigation.navigateToLogin) {
          navigation.navigateToLogin();
        }
      },
      () => {
        // Handle cancel
        console.log('User cancelled logout');
      }
    );
  };

  const handleTabPress = (tabName) => {
    setActiveTab(tabName);
    // Close sidebar after selection
    toggleSidebar();
    
    // Navigate to the appropriate tab using React Navigation
    if (navigation && navigation.navigate) {
      switch (tabName) {
        case 'Categories':
          navigation.navigate('Categories');
          break;
        case 'My Orders':
          // For now, just show an alert since we don't have this screen yet
          showAlert('Coming Soon', 'My Orders feature will be available soon!');
          break;
        case 'Wishlist':
          navigation.navigate('Wishlist');
          break;
        case 'Profile':
          navigation.navigate('User');
          break;
        case 'Settings':
          // For now, just show an alert since we don't have this screen yet
          showAlert('Coming Soon', 'Settings feature will be available soon!');
          break;
        case 'Help & Support':
          // For now, just show an alert since we don't have this screen yet
          showAlert('Coming Soon', 'Help & Support feature will be available soon!');
          break;
        default:
          break;
      }
    }
  };

  // Horizontal categories list data
  const categories = [
    { key: 'kitchen', label: 'Kitchenware', icon: require('../assests/plates.png') },
    { key: 'decor', label: 'Home Decor', icon: require('../assests/HomeDecor.png') },
    { key: 'furniture', label: 'Furniture', icon: require('../assests/Furniture.png') },
    { key: 'lights', label: 'Lights', icon: require('../assests/Lights.png') },
    { key: 'threads', label: 'Threads', icon: require('../assests/thread.png') },
  ];

  // Sample products data
  const featuredProducts = [
    {
      id: 1,
      title: 'Handcrafted Wooden Bowl Set',
      price: 9,
      originalPrice: 24,
      image: require('../assests/plates.png'),
      category: 'Kitchenware',
      quantity: '250 g',
      savings: 15,
      deliveryTime: '6 mins',
    },
    {
      id: 2,
      title: 'Vintage Brass Table Lamp',
      price: 24,
      originalPrice: 53,
      image: require('../assests/Lights.png'),
      category: 'Lights',
      quantity: '1 pack (180-200 g)',
      savings: 29,
      deliveryTime: '6 mins',
    },
    {
      id: 3,
      title: 'Traditional Handwoven Rug',
      price: 21,
      originalPrice: 48,
      image: require('../assests/HomeDecor.png'),
      category: 'Home Decor',
      quantity: '3 Pcs',
      savings: 27,
      deliveryTime: '6 mins',
    },
    {
      id: 4,
      title: 'Antique Wooden Chair',
      price: 35,
      originalPrice: 65,
      image: require('../assests/Furniture.png'),
      category: 'Furniture',
      quantity: '1 Piece',
      savings: 30,
      deliveryTime: '6 mins',
    },
  ];

  // Carousel images data
  const carouselImages = [
    { id: 1, source: require('../assests/c1.png') },
    { id: 2, source: require('../assests/c3.png') },
    { id: 3, source: require('../assests/c2.png') },
    { id: 4, source: require('../assests/c4.png') },
    // { id: 5, source: require('../assests/thread.png') },
  ];

  // Product interaction handlers
  const handleProductPress = (product) => {
    showAlert('Product Selected', `You selected: ${product.title}`);
  };

  const handleAddToCart = (product) => {
    const newCartItems = new Set(cartItems);
    if (newCartItems.has(product.id)) {
      newCartItems.delete(product.id);
      showAlert('Removed from Cart', `${product.title} removed from cart`);
    } else {
      newCartItems.add(product.id);
      showAlert('Added to Cart', `${product.title} added to cart`);
    }
    setCartItems(newCartItems);
  };

  const handleAddToWishlist = (product) => {
    const newWishlistItems = new Set(wishlistItems);
    if (newWishlistItems.has(product.id)) {
      newWishlistItems.delete(product.id);
      showAlert('Removed from Wishlist', `${product.title} removed from wishlist`);
    } else {
      newWishlistItems.add(product.id);
      showAlert('Added to Wishlist', `${product.title} added to wishlist`);
    }
    setWishlistItems(newWishlistItems);
  };

  const handleViewDetails = (product) => {
    showAlert(
      'Product Details',
      `Title: ${product.title}\nPrice: ₹${product.price}\nCategory: ${product.category}\nRating: ${product.rating}★`
    );
  };

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <View style={styles.container}>
      
      
      {/* Background Color */}
      <View style={styles.backgroundColor} />
      
      {/* Custom Header */}
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          {/* Menu icon on the left */}
          <TouchableOpacity style={styles.menuButton} onPress={toggleSidebar}>
            <Image
              source={require('../assests/menu.png')}
              style={styles.menuIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          {/* Search bar in the center */}
          <View style={styles.searchContainer}>
            <View style={styles.searchInputContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search products..."
                placeholderTextColor="#8B4513"
                value={searchText}
                onChangeText={setSearchText}
                textAlign="left"
              />
              <Image
                source={require('../assests/find.png')}
                style={styles.searchIcon}
                resizeMode="contain"
              />
            </View>
          </View>
          
          {/* Icons on the right */}
          <View style={styles.iconsContainer}>
            {/* Heart icon removed - now available in bottom tab navigation */}
          </View>
        </View>
      </SafeAreaView>

      {/* Main content under header */}
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Horizontal Categories */}
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScrollContent}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.key}
                activeOpacity={0.8}
                style={styles.categoryItem}
                onPress={() => navigation?.navigate('Categories')}
              >
                <View style={styles.categoryIconWrap}>
                  <Image source={cat.icon} style={styles.categoryIcon} resizeMode="contain" />
                </View>
                <Text style={styles.categoryLabel} numberOfLines={1}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Auto-scroll Image Carousel */}
        <View style={styles.carouselSection}>
          <View style={styles.carouselContainer}>
            <Image
              source={carouselImages[currentImageIndex].source}
              style={styles.carouselImage}
              resizeMode="cover"
            />
            {/* Dots indicator */}
            <View style={styles.dotsContainer}>
              {carouselImages.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    index === currentImageIndex && styles.activeDot,
                  ]}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Featured Products Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>Most Searched Products</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsScrollContent}
          >
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  isInWishlist: wishlistItems.has(product.id),
                  isInCart: cartItems.has(product.id),
                }}
                onPress={handleProductPress}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                onViewDetails={handleViewDetails}
                showWishlistButton={true}
                showCartButton={true}
                showDetailsButton={true}
                cardWidth={180}
                cardHeight={240}
                imageHeight={140}
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Sidebar */}
      <Animated.View 
        style={[
          styles.sidebar,
          {
            transform: [{ translateX: sidebarAnimation }]
          }
        ]}
      >
        {/* Sidebar Background Color */}
        <View style={styles.sidebarBackgroundColor} />
        
        <View style={styles.sidebarContent}>
          <View style={styles.sidebarHeader}>
            <TouchableOpacity onPress={handleLogoPress} activeOpacity={0.8}>
              <Animated.View
                style={{
                  transform: [
                    {
                      rotate: logoRotation.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '360deg'],
                      }),
                    },
                  ],
                }}
              >
                <Image
                  source={require('../assests/Logo.png')}
                  style={styles.sidebarLogo}
                  resizeMode="contain"
                />
              </Animated.View>
            </TouchableOpacity>
            {isLogoRotated && (
              <Animated.View style={styles.logoTextContainer}>
                <Text style={styles.sidebarTitle}>Old Banjara Market</Text>
                <Text style={styles.sidebarSubtitle}>Since 1990</Text>
              </Animated.View>
            )}
          </View>
          
          <View style={styles.sidebarMenu}>
            <TouchableOpacity 
              style={[styles.sidebarItem, activeTab === 'Home' && styles.sidebarItemActive]}
              onPress={() => handleTabPress('Home')}
            >
              <Text style={[styles.sidebarItemText, activeTab === 'Home' && styles.sidebarItemTextActive]}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sidebarItem, activeTab === 'Categories' && styles.sidebarItemActive]}
              onPress={() => handleTabPress('Categories')}
            >
              <Text style={[styles.sidebarItemText, activeTab === 'Categories' && styles.sidebarItemTextActive]}>Categories</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sidebarItem, activeTab === 'My Orders' && styles.sidebarItemActive]}
              onPress={() => handleTabPress('My Orders')}
            >
              <Text style={[styles.sidebarItemText, activeTab === 'My Orders' && styles.sidebarItemTextActive]}>My Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sidebarItem, activeTab === 'Wishlist' && styles.sidebarItemActive]}
              onPress={() => handleTabPress('Wishlist')}
            >
              <Text style={[styles.sidebarItemText, activeTab === 'Wishlist' && styles.sidebarItemTextActive]}>Wishlist</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sidebarItem, activeTab === 'Profile' && styles.sidebarItemActive]}
              onPress={() => handleTabPress('Profile')}
            >
              <Text style={[styles.sidebarItemText, activeTab === 'Profile' && styles.sidebarItemTextActive]}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sidebarItem, activeTab === 'Settings' && styles.sidebarItemActive]}
              onPress={() => handleTabPress('Settings')}
            >
              <Text style={[styles.sidebarItemText, activeTab === 'Settings' && styles.sidebarItemTextActive]}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sidebarItem, activeTab === 'Help & Support' && styles.sidebarItemActive]}
              onPress={() => handleTabPress('Help & Support')}
            >
              <Text style={[styles.sidebarItemText, activeTab === 'Help & Support' && styles.sidebarItemTextActive]}>Help & Support</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.sidebarItem}
              onPress={handleLogout}
            >
              <Text style={styles.sidebarItemText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* Overlay for sidebar */}
      {isSidebarOpen && (
        <TouchableOpacity 
          style={styles.overlay}
          onPress={toggleSidebar}
          activeOpacity={1}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  backgroundColor: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    // backgroundColor: 'rgb(255, 253, 208)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    // paddingVertical: 15,
    // backgroundColor: 'rgb(216, 109, 37)',
  },
  searchContainer: {
    flex: 1,
    marginHorizontal: 10,
    marginTop: 20,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.3)',
    paddingHorizontal: 15,
    height: 40,
  },
  searchIcon: {
    width: 16,
    height: 16,
    tintColor: '#8B4513',
    marginLeft: 8,
    resizeMode:"contain",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#8B4513',
    // textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 120 : 80,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  menuButton: {
    marginTop:20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    width: 44,
    height: 44,
    tintColor: '#8B4513',
  },
  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  iconImage: {
    width: 24,
    height: 24,
    tintColor: '#8B4513',
  },
  categoriesSection: {
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#8B4513',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  categoriesScrollContent: {
    paddingHorizontal: 10,
  },
  categoryItem: {
    width: 90,
    marginRight: 12,
    alignItems: 'center',
  },
  categoryIconWrap: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(139, 69, 19, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.25)',
  },
  categoryIcon: {
    width: 40,
    height: 40,
  },
  categoryLabel: {
    marginTop: 6,
    fontSize: 12,
    color: '#8B4513',
    textAlign: 'center',
  },
  carouselSection: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  carouselContainer: {
    height: 200,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.2)',
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#8B4513',
    width: 12,
    height: 8,
    borderRadius: 4,
  },
  productsSection: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  productsScrollContent: {
    paddingHorizontal: 5,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 300,
    height: '100%',
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sidebarBackgroundColor: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgb(255, 253, 208)',
  },
  sidebarContent: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  sidebarHeader: {
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.3)',
  },
  sidebarLogo: {
    width: 150,
    height: 150,
    // marginBottom: 10,
  },
  logoTextContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    textAlign: 'center',
  },
  sidebarSubtitle: {
    fontSize: 14,
    color: '#8B4513',
    textAlign: 'center',
    marginTop: 2,
    fontStyle: 'italic',
  },
  sidebarMenu: {
    flex: 1,
  },
  sidebarItem: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  sidebarItemActive: {
    backgroundColor: '#8B4513',
    borderRadius: 8,
    marginVertical: 2,
  },
  sidebarItemText: {
    fontSize: 16,
    color: '#8B4513',
    fontWeight: '500',
  },
  sidebarItemTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  },
});

export default HomeScreen;
