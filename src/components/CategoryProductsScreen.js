import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const CategoryProductsScreen = ({ navigation, route }) => {
  const { categoryKey, categoryName } = route.params || {};
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');

  // Subcategories for different main categories
  const getSubcategories = (mainCategory) => {
    const subcategoriesMap = {
      'textiles': [
        { key: 'all', name: 'All', icon: require('../assests/thread.png') },
        { key: 'sarees', name: 'Sarees', icon: require('../assests/thread.png') },
        { key: 'shawls', name: 'Shawls', icon: require('../assests/thread.png') },
        { key: 'cushions', name: 'Cushions', icon: require('../assests/thread.png') },
        { key: 'curtains', name: 'Curtains', icon: require('../assests/thread.png') },
        { key: 'bedding', name: 'Bedding', icon: require('../assests/thread.png') },
      ],
      'pottery': [
        { key: 'all', name: 'All', icon: require('../assests/plates.png') },
        { key: 'plates', name: 'Plates', icon: require('../assests/plates.png') },
        { key: 'bowls', name: 'Bowls', icon: require('../assests/plates.png') },
        { key: 'mugs', name: 'Mugs', icon: require('../assests/plates.png') },
        { key: 'decorative', name: 'Decorative', icon: require('../assests/plates.png') },
        { key: 'planters', name: 'Planters', icon: require('../assests/plates.png') },
      ],
      'wooden': [
        { key: 'all', name: 'All', icon: require('../assests/Furniture.png') },
        { key: 'furniture', name: 'Furniture', icon: require('../assests/Furniture.png') },
        { key: 'decorative', name: 'Decorative', icon: require('../assests/Furniture.png') },
        { key: 'kitchen', name: 'Kitchen', icon: require('../assests/Furniture.png') },
        { key: 'toys', name: 'Toys', icon: require('../assests/Furniture.png') },
        { key: 'storage', name: 'Storage', icon: require('../assests/Furniture.png') },
      ],
      'home_decor': [
        { key: 'all', name: 'All', icon: require('../assests/HomeDecor.png') },
        { key: 'wall_art', name: 'Wall Art', icon: require('../assests/HomeDecor.png') },
        { key: 'vases', name: 'Vases', icon: require('../assests/HomeDecor.png') },
        { key: 'candles', name: 'Candles', icon: require('../assests/HomeDecor.png') },
        { key: 'mirrors', name: 'Mirrors', icon: require('../assests/HomeDecor.png') },
        { key: 'clocks', name: 'Clocks', icon: require('../assests/HomeDecor.png') },
      ],
      'lighting': [
        { key: 'all', name: 'All', icon: require('../assests/Lights.png') },
        { key: 'table_lamps', name: 'Table Lamps', icon: require('../assests/Lights.png') },
        { key: 'floor_lamps', name: 'Floor Lamps', icon: require('../assests/Lights.png') },
        { key: 'pendant', name: 'Pendant', icon: require('../assests/Lights.png') },
        { key: 'wall_sconces', name: 'Wall Sconces', icon: require('../assests/Lights.png') },
        { key: 'candles', name: 'Candles', icon: require('../assests/Lights.png') },
      ],
    };
    return subcategoriesMap[mainCategory] || [
      { key: 'all', name: 'All', icon: require('../assests/categories.png') },
    ];
  };

  const subcategories = getSubcategories(categoryKey);

  // Sample products data for different categories
  const getProducts = (category, subcategory) => {
    const allProducts = [
      {
        id: 1,
        title: 'Handwoven Cotton Saree',
        price: 1200,
        originalPrice: 1800,
        image: require('../assests/thread.png'),
        category: 'Textiles',
        quantity: '1 Piece',
        savings: 600,
        deliveryTime: '2-3 days',
        isBuyAgain: true,
        isLocked: true,
        minOrder: 399,
      },
      {
        id: 2,
        title: 'Traditional Pottery Bowl Set',
        price: 450,
        originalPrice: 650,
        image: require('../assests/plates.png'),
        category: 'Pottery',
        quantity: 'Set of 4',
        savings: 200,
        deliveryTime: '1-2 days',
        isBuyAgain: false,
        isLocked: true,
        minOrder: 399,
      },
      {
        id: 3,
        title: 'Handcrafted Wooden Chair',
        price: 2500,
        originalPrice: 3500,
        image: require('../assests/Furniture.png'),
        category: 'Furniture',
        quantity: '1 Piece',
        savings: 1000,
        deliveryTime: '3-5 days',
        isBuyAgain: true,
        isLocked: false,
      },
      {
        id: 4,
        title: 'Brass Table Lamp',
        price: 1800,
        originalPrice: 2400,
        image: require('../assests/Lights.png'),
        category: 'Lighting',
        quantity: '1 Piece',
        savings: 600,
        deliveryTime: '2-3 days',
        isBuyAgain: false,
        isLocked: true,
        minOrder: 399,
      },
      {
        id: 5,
        title: 'Traditional Wall Hanging',
        price: 800,
        originalPrice: 1200,
        image: require('../assests/HomeDecor.png'),
        category: 'Home Decor',
        quantity: '1 Piece',
        savings: 400,
        deliveryTime: '1-2 days',
        isBuyAgain: true,
        isLocked: false,
      },
      {
        id: 6,
        title: 'Handwoven Cushion Cover',
        price: 350,
        originalPrice: 500,
        image: require('../assests/thread.png'),
        category: 'Textiles',
        quantity: '1 Piece',
        savings: 150,
        deliveryTime: '1-2 days',
        isBuyAgain: false,
        isLocked: true,
        minOrder: 399,
      },
    ];

    if (subcategory === 'all') {
      return allProducts.filter(product => product.category.toLowerCase().includes(category?.toLowerCase() || ''));
    }
    return allProducts.filter(product => 
      product.category.toLowerCase().includes(category?.toLowerCase() || '') &&
      product.title.toLowerCase().includes(subcategory.toLowerCase())
    );
  };

  const products = getProducts(categoryName, selectedSubcategory);

  const handleSubcategoryPress = (subcategory) => {
    setSelectedSubcategory(subcategory.key);
  };

  const handleProductPress = (product) => {
    // Navigate to product details
    console.log('Product pressed:', product.title);
  };

  const handleAddToCart = (product) => {
    console.log('Added to cart:', product.title);
  };

  const handleAddToWishlist = (product) => {
    console.log('Added to wishlist:', product.title);
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleWishlistPress = () => {
    navigation.navigate('Wishlist');
  };

  const handleSearch = () => {
    // Navigate to search results
    console.log('Search functionality');
  };

  const handleViewCart = () => {
    navigation.navigate('Cart');
  };

  const renderSubcategoryItem = (subcategory) => (
    <TouchableOpacity
      key={subcategory.key}
      style={[
        styles.subcategoryItem,
        selectedSubcategory === subcategory.key && styles.subcategoryItemActive
      ]}
      onPress={() => handleSubcategoryPress(subcategory)}
      activeOpacity={0.8}
    >
      <View style={[
        styles.subcategoryIconContainer,
        selectedSubcategory === subcategory.key && styles.subcategoryIconContainerActive
      ]}>
        <Image
          source={subcategory.icon}
          style={styles.subcategoryIcon}
          resizeMode="contain"
        />
      </View>
      <Text style={[
        styles.subcategoryName,
        selectedSubcategory === subcategory.key && styles.subcategoryNameActive
      ]}>
        {subcategory.name}
      </Text>
    </TouchableOpacity>
  );

  const renderProductCard = (product) => (
    <View key={product.id} style={styles.productCard}>
      {product.isBuyAgain && (
        <View style={styles.buyAgainLabel}>
          <Text style={styles.buyAgainText}>Buy Again</Text>
        </View>
      )}
      
      <TouchableOpacity style={styles.wishlistButton}>
        <Image
          source={require('../assests/heart.png')}
          style={styles.wishlistIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <View style={styles.productImageContainer}>
        <Image
          source={product.image}
          style={styles.productImage}
          resizeMode="cover"
        />
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.productInfo}>
        {product.isLocked && (
          <View style={styles.lockContainer}>
            <View style={styles.lockIcon}>
              <Text style={styles.lockText}>🔒</Text>
            </View>
            <Text style={styles.lockPrice}>₹{product.price}</Text>
            <Text style={styles.minOrderText}>shop for ₹{product.minOrder} </Text>
          </View>
        )}
        
        <View style={styles.priceContainer}>
          <Text style={styles.currentPrice}>₹{product.price}</Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
          )}
        </View>
        
        <Text style={styles.quantity}>{product.quantity}</Text>
        
        {product.savings && (
          <Text style={styles.savings}>SAVE ₹{product.savings}</Text>
        )}
        
        <Text style={styles.productTitle}>{product.title}</Text>
        
        <View style={styles.deliveryContainer}>
          <Text style={styles.deliveryTime}>⚡ {product.deliveryTime}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Background Color */}
      <View style={styles.backgroundColor} />
      
      {/* Status Bar */}
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Image
              source={require('../assests/menu.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>{categoryName || 'Products'}</Text>
          
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.headerIconButton} onPress={handleWishlistPress}>
              <Image
                source={require('../assests/heart.png')}
                style={styles.headerIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIconButton} onPress={handleSearch}>
              <Image
                source={require('../assests/find.png')}
                style={styles.headerIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          {/* Left Sidebar - Subcategories */}
          <View style={styles.sidebar}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {subcategories.map(renderSubcategoryItem)}
            </ScrollView>
          </View>

          {/* Main Content Area */}
          <View style={styles.mainContent}>
            {/* Promotional Banner */}
            <View style={styles.bannerContainer}>
              <View style={styles.banner}>
                <View style={styles.bannerContent}>
                  <Text style={styles.bannerTitle}>Freshly Launched</Text>
                  <Text style={styles.bannerSubtitle}>UP TO 30% OFF</Text>
                  <TouchableOpacity style={styles.exploreButton}>
                    <Text style={styles.exploreButtonText}>Explore</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.bannerImageContainer}>
                  <Image
                    source={require('../assests/plates.png')}
                    style={styles.bannerImage}
                    resizeMode="contain"
                  />
                </View>
              </View>
            </View>

            {/* Products Grid */}
            <ScrollView 
              style={styles.productsContainer}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.productsGrid}
            >
              {products.map(renderProductCard)}
            </ScrollView>
          </View>
        </View>

        {/* View Cart Button */}
        <View style={styles.viewCartContainer}>
          <TouchableOpacity style={styles.viewCartButton} onPress={handleViewCart}>
            <View style={styles.viewCartContent}>
              <Image
                source={require('../assests/Cart.png')}
                style={styles.cartIcon}
                resizeMode="contain"
              />
              <View style={styles.cartTextContainer}>
                <Text style={styles.viewCartText}>View Cart</Text>
                <Text style={styles.cartItemsText}>3 items</Text>
              </View>
              <Image
                source={require('../assests/menu.png')}
                style={styles.arrowIcon}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  backgroundColor: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    flex: 1,
    textAlign: 'center',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconButton: {
    padding: 8,
    marginLeft: 8,
  },
  headerIcon: {
    width: 24,
    height: 24,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 100,
    backgroundColor: '#F8F9FA',
    borderRightWidth: 1,
    borderRightColor: 'rgba(0, 0, 0, 0.1)',
  },
  subcategoryItem: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 8,
  },
  subcategoryItemActive: {
    backgroundColor: '#E8F5E8',
  },
  subcategoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  subcategoryIconContainerActive: {
    backgroundColor: 'rgba(139, 69, 19, 0.2)',
  },
  subcategoryIcon: {
    width: 24,
    height: 24,
  },
  subcategoryName: {
    fontSize: 10,
    fontWeight: '600',
    color: '#8B4513',
    textAlign: 'center',
  },
  subcategoryNameActive: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  bannerContainer: {
    padding: 16,
  },
  banner: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 16,
    color: '#4CAF50',
    marginBottom: 12,
  },
  exploreButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  exploreButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },
  bannerImageContainer: {
    width: 80,
    height: 80,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  productsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 100,
  },
  productCard: {
    width: (width - 132) / 2, // Account for sidebar and padding
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    position: 'relative',
  },
  buyAgainLabel: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 1,
  },
  buyAgainText: {
    fontSize: 10,
    color: '#666666',
    fontWeight: '500',
  },
  wishlistButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
    padding: 4,
  },
  wishlistIcon: {
    width: 20,
    height: 20,
  },
  productImageContainer: {
    height: 120,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  addButton: {
    position: 'absolute',
    bottom: 8,
    left: '50%',
    transform: [{ translateX: -25 }],
    backgroundColor: '#E91E63',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 4,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productInfo: {
    padding: 12,
  },
  lockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  lockIcon: {
    marginRight: 4,
  },
  lockText: {
    fontSize: 12,
  },
  lockPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B4513',
    marginRight: 8,
  },
  minOrderText: {
    fontSize: 12,
    color: '#4CAF50',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#8B4513',
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  quantity: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  savings: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    marginBottom: 4,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 4,
  },
  deliveryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryTime: {
    fontSize: 12,
    color: '#666666',
  },
  viewCartContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  viewCartButton: {
    backgroundColor: '#E91E63',
    borderRadius: 8,
    paddingVertical: 12,
  },
  viewCartContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  cartTextContainer: {
    alignItems: 'center',
    marginRight: 12,
  },
  viewCartText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cartItemsText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  arrowIcon: {
    width: 20,
    height: 20,
    transform: [{ rotate: '90deg' }],
  },
});

export default CategoryProductsScreen;
