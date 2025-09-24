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
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const sidebarAnimation = useState(new Animated.Value(-300))[0];
  const logoRotation = useState(new Animated.Value(0))[0];
  const bannerAnimation = useState(new Animated.Value(0))[0];
  const { showConfirm, showAlert } = usePopup();

  // Auto-scroll carousel banner
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prevIndex) => 
        prevIndex === 2 ? 0 : prevIndex + 1
      );
    }, 3000); // Change banner every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const toggleSidebar = () => {
    const toValue = isSidebarOpen ? -300 : 0;
    setIsSidebarOpen(!isSidebarOpen);
    
    Animated.timing(sidebarAnimation, {
      toValue: toValue,
      duration: 300,
      useNativeDriver: true,
    }).start();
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
          navigation.navigate('Orders');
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
      image: require('../assests/Clock.png'),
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
      image: require('../assests/Clock1.png'),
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
      image: require('../assests/Clock1.png'),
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
      image: require('../assests/Clock.png'),
      category: 'Furniture',
      quantity: '1 Piece',
      savings: 30,
      deliveryTime: '6 mins',
    },
  ];

  // Best Sellers data
  const bestSellers = [
    {
      id: 5,
      title: 'Premium Ceramic Dinner Set',
      price: 45,
      originalPrice: 80,
      image: require('../assests/Stool.png'),
      category: 'Kitchenware',
      quantity: '12 Pieces',
      savings: 35,
      deliveryTime: '6 mins',
      rating: 4.8,
      sales: '500+ sold',
    },
    {
      id: 6,
      title: 'Handwoven Cotton Curtains',
      price: 28,
      originalPrice: 45,
      image: require('../assests/Table.png'),
      category: 'Home Decor',
      quantity: '2 Panels',
      savings: 17,
      deliveryTime: '6 mins',
      rating: 4.9,
      sales: '300+ sold',
    },
    {
      id: 7,
      title: 'Vintage Wooden Coffee Table',
      price: 65,
      originalPrice: 120,
      image: require('../assests/Furniture.png'),
      category: 'Furniture',
      quantity: '1 Piece',
      savings: 55,
      deliveryTime: '6 mins',
      rating: 4.7,
      sales: '200+ sold',
    },
    {
      id: 8,
      title: 'Artisan Brass Pendant Light',
      price: 35,
      originalPrice: 60,
      image: require('../assests/Tables.png'),
      category: 'Lights',
      quantity: '1 Piece',
      savings: 25,
      deliveryTime: '6 mins',
      rating: 4.6,
      sales: '150+ sold',
    },
  ];

  // Trending products data
  const trendingProducts = [
    {
      id: 9,
      title: 'Antique Roman Numeral Wall Clock',
      price: 85,
      originalPrice: 120,
      image: require('../assests/Mirror.png'),
      category: 'Home Decor',
      quantity: '1 Piece',
      savings: 35,
      deliveryTime: '6 mins',
      rating: 4.8,
      trending: true,
    },
    {
      id: 10,
      title: 'Handcrafted Bohemian Handbag',
      price: 45,
      originalPrice: 75,
      image: require('../assests/Wooden.png'),
      category: 'Accessories',
      quantity: '1 Piece',
      savings: 30,
      deliveryTime: '6 mins',
      rating: 4.6,
      trending: true,
    },
    {
      id: 11,
      title: 'Ornate Bronze Wall Clock',
      price: 95,
      originalPrice: 140,
      image: require('../assests/Imageo.png'),
      category: 'Home Decor',
      quantity: '1 Piece',
      savings: 45,
      deliveryTime: '6 mins',
      rating: 4.9,
      trending: true,
    },
    {
      id: 12,
      title: 'Carved Wooden Side Table',
      price: 120,
      originalPrice: 180,
      image: require('../assests/Imageo.png'),
      category: 'Furniture',
      quantity: '1 Piece',
      savings: 60,
      deliveryTime: '6 mins',
      rating: 4.7,
      trending: true,
    },
    {
      id: 13,
      title: 'Golden Sunburst Mirror',
      price: 65,
      originalPrice: 95,
      image: require('../assests/Imageo.png'),
      category: 'Home Decor',
      quantity: '1 Piece',
      savings: 30,
      deliveryTime: '6 mins',
      rating: 4.5,
      trending: true,
    },
    {
      id: 14,
      title: 'Vintage Brass Wall Clock',
      price: 75,
      originalPrice: 110,
      image: require('../assests/Imageo.png'),
      category: 'Home Decor',
      quantity: '1 Piece',
      savings: 35,
      deliveryTime: '6 mins',
      rating: 4.8,
      trending: true,
    },
    {
      id: 15,
      title: 'Hand-Carved Wooden Table',
      price: 150,
      originalPrice: 220,
      image: require('../assests/Imageo.png'),
      category: 'Furniture',
      quantity: '1 Piece',
      savings: 70,
      deliveryTime: '6 mins',
      rating: 4.9,
      trending: true,
    },
    {
      id: 16,
      title: 'Velvet Orange Armchair Set',
      price: 200,
      originalPrice: 300,
      image: require('../assests/Imageo.png'),
      category: 'Furniture',
      quantity: '1 Set',
      savings: 100,
      deliveryTime: '6 mins',
      rating: 4.7,
      trending: true,
    },
    {
      id: 17,
      title: 'Carved Wooden Stool Set',
      price: 80,
      originalPrice: 120,
      image: require('../assests/Imageo.png'),
      category: 'Furniture',
      quantity: 'Set of 3',
      savings: 40,
      deliveryTime: '6 mins',
      rating: 4.6,
      trending: true,
    },
  ];

  // New Arrivals data
  const newArrivals = [
    {
      id: 13,
      title: 'Minimalist Ceramic Plant Pot',
      price: 12,
      originalPrice: 20,
      image: require('../assests/plant.png'),
      category: 'Home Decor',
      quantity: '1 Piece',
      savings: 8,
      deliveryTime: '6 mins',
      rating: 4.1,
      isNew: true,
    },
    {
      id: 14,
      title: 'Artisan Woven Basket Set',
      price: 30,
      originalPrice: 50,
      image: require('../assests/HomeDecor.png'),
      category: 'Home Decor',
      quantity: '3 Pieces',
      savings: 20,
      deliveryTime: '6 mins',
      rating: 4.0,
      isNew: true,
    },
    {
      id: 15,
      title: 'Modern Geometric Wall Art',
      price: 20,
      originalPrice: 35,
      image: require('../assests/HomeDecor.png'),
      category: 'Home Decor',
      quantity: '1 Set',
      savings: 15,
      deliveryTime: '6 mins',
      rating: 4.2,
      isNew: true,
    },
    {
      id: 16,
      title: 'Handmade Terracotta Bowls',
      price: 16,
      originalPrice: 25,
      image: require('../assests/plates.png'),
      category: 'Kitchenware',
      quantity: '4 Pieces',
      savings: 9,
      deliveryTime: '6 mins',
      rating: 4.3,
      isNew: true,
    },
  ];

  // Special Offers data
  const specialOffers = [
    {
      id: 17,
      title: 'Luxury Silk Cushion Covers',
      price: 25,
      originalPrice: 60,
      image: require('../assests/HomeDecor.png'),
      category: 'Home Decor',
      quantity: '4 Pieces',
      savings: 35,
      deliveryTime: '6 mins',
      rating: 4.6,
      offer: '50% OFF',
    },
    {
      id: 18,
      title: 'Premium Wooden Cutlery Set',
      price: 35,
      originalPrice: 70,
      image: require('../assests/plates.png'),
      category: 'Kitchenware',
      quantity: '6 Pieces',
      savings: 35,
      deliveryTime: '6 mins',
      rating: 4.5,
      offer: '50% OFF',
    },
    {
      id: 19,
      title: 'Designer Floor Lamp',
      price: 45,
      originalPrice: 90,
      image: require('../assests/Lights.png'),
      category: 'Lights',
      quantity: '1 Piece',
      savings: 45,
      deliveryTime: '6 mins',
      rating: 4.4,
      offer: '50% OFF',
    },
    {
      id: 20,
      title: 'Handwoven Table Runner',
      price: 18,
      originalPrice: 36,
      image: require('../assests/thread.png'),
      category: 'Home Decor',
      quantity: '1 Piece',
      savings: 18,
      deliveryTime: '6 mins',
      rating: 4.3,
      offer: '50% OFF',
    },
  ];

  // Customer Favorites data
  const customerFavorites = [
    {
      id: 21,
      title: 'Artisan Ceramic Dinner Plates',
      price: 32,
      originalPrice: 55,
      image: require('../assests/plates.png'),
      category: 'Kitchenware',
      quantity: '6 Pieces',
      savings: 23,
      deliveryTime: '6 mins',
      rating: 4.9,
      reviews: '150+ reviews',
    },
    {
      id: 22,
      title: 'Vintage Style Floor Rug',
      price: 55,
      originalPrice: 85,
      image: require('../assests/HomeDecor.png'),
      category: 'Home Decor',
      quantity: '1 Piece',
      savings: 30,
      deliveryTime: '6 mins',
      rating: 4.8,
      reviews: '120+ reviews',
    },
    {
      id: 23,
      title: 'Handcrafted Wooden Stool',
      price: 40,
      originalPrice: 65,
      image: require('../assests/Furniture.png'),
      category: 'Furniture',
      quantity: '1 Piece',
      savings: 25,
      deliveryTime: '6 mins',
      rating: 4.7,
      reviews: '95+ reviews',
    },
    {
      id: 24,
      title: 'Modern Pendant Light Set',
      price: 28,
      originalPrice: 45,
      image: require('../assests/Lights.png'),
      category: 'Lights',
      quantity: '3 Pieces',
      savings: 17,
      deliveryTime: '6 mins',
      rating: 4.6,
      reviews: '80+ reviews',
    },
  ];

  // Carousel images data
  const carouselImages = [
    { id: 1, source: require('../assests/c2.png') },
    { id: 2, source: require('../assests/c1.png') },
    { id: 3, source: require('../assests/c3.png') },
    { id: 4, source: require('../assests/c2.png') },
    { id: 5, source: require('../assests/c4.png') },
    // { id: 6, source: require('../assests/thread.png') },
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
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        
        {/* Auto-scrolling Carousel Banner */}
        <View style={styles.bannerContainer}>
          <View style={styles.carouselItem}>
            <Text style={styles.bannerTextContent}>
              {currentBannerIndex === 0 && "🔥 50% OFF - LIMITED TIME! "}
              {currentBannerIndex === 1 && "🎉 FREE SHIPPING ON ALL ORDERS!"}
              {currentBannerIndex === 2 && "⭐ NEW ARRIVALS DAILY!"}
            </Text>
          </View>
        </View>
        
        <View style={styles.headerContainer}>
          {/* Menu Button Section */}
          <View style={styles.menuSection}>
            <TouchableOpacity style={styles.menuButton} onPress={toggleSidebar}>
              <Image
                source={require('../assests/menu.png')}
                style={styles.menuIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          {/* Search Bar Section */}
          <View style={styles.searchSection}>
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

        {/* Best Sellers Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>🔥 Best Sellers</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsScrollContent}
          >
            {bestSellers.map((product) => (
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

        {/* Promotional Offer Section */}
        <View style={styles.promotionalSection}>
          <Image
            source={require('../assests/Imageo.png')}
            style={styles.promotionalBackgroundImage}
            resizeMode="cover"
          />
          <View style={styles.promotionalOverlay}>
            <View style={styles.promotionalTextContainer}>
              <Text style={styles.promotionalTitle}>Special Offers</Text>
              <Text style={styles.promotionalSubtitle}>Exclusive deals for you!</Text>
              {/* <Text style={styles.promotionalDescription}>
                • 50% OFF on selected items{'\n'}
                • Free shipping on orders above ₹500{'\n'}
                • New arrivals every week{'\n'}
                • Limited time offers
              </Text> */}
            </View>
          </View>
        </View>

        {/* Trending Products Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>📈 Trending Now</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsScrollContent}
          >
            {trendingProducts.map((product) => (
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

        {/* New Arrivals Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>✨ New Arrivals</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsScrollContent}
          >
            {newArrivals.map((product) => (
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

        {/* Special Offers Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>🎉 Special Offers</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsScrollContent}
          >
            {specialOffers.map((product) => (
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

        {/* Customer Favorites Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>⭐ Customer Favorites</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsScrollContent}
          >
            {customerFavorites.map((product) => (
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
    backgroundColor: 'transparent',
    zIndex: 1,
    paddingTop: 0,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  backgroundColor: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    
  },
  menuSection: {
    marginRight: 10,
  },
  searchSection: {
    flex: 1,
    // marginBottom: 5,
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
    paddingTop: 10,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    width: 44,
    height: 44,
    tintColor: '#8B4513',
  },
  categoriesSection: {
    // paddingTop: 5,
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
    // marginRight: 6,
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
    height: 150,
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
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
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
    backgroundColor: '#fff',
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
  bannerContainer: {
    backgroundColor: '#FF6B35',
    paddingVertical: 4,
    overflow: 'hidden',
    marginHorizontal: 10,
    borderRadius: 8,
    marginBottom: 5,
    marginTop: -10,
  },
  bannerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerTextContent: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  carouselContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carouselItem: {
    width: Dimensions.get('window').width - 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  promotionalSection: {
    marginHorizontal: 12,
    marginVertical: 15,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 170,
    position: 'relative',
  },
  promotionalBackgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  promotionalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  promotionalTextContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    maxWidth: '60%',
  },
  promotionalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'right',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  promotionalSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 12,
    fontStyle: 'italic',
    textAlign: 'right',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  promotionalDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
    textAlign: 'right',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});

export default HomeScreen;
