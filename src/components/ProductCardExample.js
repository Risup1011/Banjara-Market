import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from './ProductCard';

const { width } = Dimensions.get('window');

const ProductCardExample = () => {
  const [wishlistItems, setWishlistItems] = useState(new Set());
  const [cartItems, setCartItems] = useState(new Set());

  // Sample product data
  const sampleProducts = [
    {
      id: 1,
      title: 'Handcrafted Wooden Bowl Set',
      price: 1299,
      originalPrice: 1599,
      image: require('../assests/plates.png'),
      category: 'Kitchenware',
      rating: 4.5,
      discount: 19,
    },
    {
      id: 2,
      title: 'Vintage Brass Table Lamp',
      price: 2499,
      image: require('../assests/Lights.png'),
      category: 'Lights',
      rating: 4.8,
    },
    {
      id: 3,
      title: 'Traditional Handwoven Rug',
      price: 3599,
      originalPrice: 4299,
      image: require('../assests/HomeDecor.png'),
      category: 'Home Decor',
      rating: 4.3,
      discount: 16,
    },
    {
      id: 4,
      title: 'Antique Wooden Chair',
      price: 4599,
      image: require('../assests/Furniture.png'),
      category: 'Furniture',
      rating: 4.7,
    },
    {
      id: 5,
      title: 'Handmade Cotton Threads',
      price: 299,
      image: require('../assests/thread.png'),
      category: 'Threads',
      rating: 4.2,
    },
  ];

  const handleProductPress = (product) => {
    Alert.alert('Product Selected', `You selected: ${product.title}`);
  };

  const handleAddToCart = (product) => {
    const newCartItems = new Set(cartItems);
    if (newCartItems.has(product.id)) {
      newCartItems.delete(product.id);
      Alert.alert('Removed from Cart', `${product.title} removed from cart`);
    } else {
      newCartItems.add(product.id);
      Alert.alert('Added to Cart', `${product.title} added to cart`);
    }
    setCartItems(newCartItems);
  };

  const handleAddToWishlist = (product) => {
    const newWishlistItems = new Set(wishlistItems);
    if (newWishlistItems.has(product.id)) {
      newWishlistItems.delete(product.id);
      Alert.alert('Removed from Wishlist', `${product.title} removed from wishlist`);
    } else {
      newWishlistItems.add(product.id);
      Alert.alert('Added to Wishlist', `${product.title} added to wishlist`);
    }
    setWishlistItems(newWishlistItems);
  };

  const handleViewDetails = (product) => {
    Alert.alert(
      'Product Details',
      `Title: ${product.title}\nPrice: ₹${product.price}\nCategory: ${product.category}\nRating: ${product.rating}★`
    );
  };

  return (
    <View style={styles.container}>
      {/* Background Color */}
      <View style={styles.backgroundColor} />
      
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Product Card Examples</Text>
          <Text style={styles.subtitle}>Reusable ProductCard Component</Text>
        </View>

        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Grid Layout Example */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Grid Layout (2 Columns)</Text>
            <View style={styles.gridContainer}>
              {sampleProducts.map((product) => (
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
                  cardWidth={(width - 60) / 2}
                />
              ))}
            </View>
          </View>

          {/* Single Column Layout Example */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Single Column Layout</Text>
            <View style={styles.singleColumnContainer}>
              {sampleProducts.slice(0, 2).map((product) => (
                <ProductCard
                  key={`single-${product.id}`}
                  product={{
                    ...product,
                    isInWishlist: wishlistItems.has(product.id),
                    isInCart: cartItems.has(product.id),
                  }}
                  onPress={handleProductPress}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  onViewDetails={handleViewDetails}
                  cardWidth={width - 40}
                  cardHeight={200}
                  imageHeight={120}
                />
              ))}
            </View>
          </View>

          {/* Minimal Version Example */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Minimal Version (No Buttons)</Text>
            <View style={styles.gridContainer}>
              {sampleProducts.slice(0, 2).map((product) => (
                <ProductCard
                  key={`minimal-${product.id}`}
                  product={{
                    ...product,
                    isInWishlist: wishlistItems.has(product.id),
                    isInCart: cartItems.has(product.id),
                  }}
                  onPress={handleProductPress}
                  showWishlistButton={false}
                  showCartButton={false}
                  showDetailsButton={false}
                  cardWidth={(width - 60) / 2}
                />
              ))}
            </View>
          </View>

          {/* Custom Styling Example */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Custom Styling</Text>
            <View style={styles.gridContainer}>
              {sampleProducts.slice(0, 2).map((product) => (
                <ProductCard
                  key={`custom-${product.id}`}
                  product={{
                    ...product,
                    isInWishlist: wishlistItems.has(product.id),
                    isInCart: cartItems.has(product.id),
                  }}
                  onPress={handleProductPress}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  onViewDetails={handleViewDetails}
                  cardWidth={(width - 60) / 2}
                  style={styles.customCard}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundColor: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgb(255, 253, 208)',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8B4513',
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 10,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B4513',
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  singleColumnContainer: {
    paddingHorizontal: 10,
  },
  customCard: {
    borderWidth: 2,
    borderColor: '#8B4513',
    shadowColor: '#8B4513',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
});

export default ProductCardExample;
