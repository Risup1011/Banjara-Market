import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CategoriesScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');

  // Old Banjara Market specific categories
  const categoriesData = [
    {
      sectionTitle: 'Traditional Crafts',
      categories: [
        { name: 'Handwoven Textiles', icon: require('../assests/thread.png'), key: 'textiles' },
        { name: 'Pottery & Ceramics', icon: require('../assests/plates.png'), key: 'pottery' },
        { name: 'Wooden Crafts', icon: require('../assests/Furniture.png'), key: 'wooden' },
        { name: 'Metal Work', icon: require('../assests/Lights.png'), key: 'metal' },
        { name: 'Bamboo Products', icon: require('../assests/HomeDecor.png'), key: 'bamboo' },
        { name: 'Leather Goods', icon: require('../assests/plant.png'), key: 'leather' },
        { name: 'Jewelry & Accessories', icon: require('../assests/heart.png'), key: 'jewelry' },
        { name: 'Traditional Toys', icon: require('../assests/categories.png'), key: 'toys' },
      ]
    },
    {
      sectionTitle: 'Home & Living',
      categories: [
        { name: 'Home Decor', icon: require('../assests/HomeDecor.png'), key: 'home_decor' },
        { name: 'Furniture', icon: require('../assests/Furniture.png'), key: 'furniture' },
        { name: 'Lighting', icon: require('../assests/Lights.png'), key: 'lighting' },
        { name: 'Kitchenware', icon: require('../assests/plates.png'), key: 'kitchenware' },
        { name: 'Bedding & Linens', icon: require('../assests/thread.png'), key: 'bedding' },
        { name: 'Storage Solutions', icon: require('../assests/plant.png'), key: 'storage' },
        { name: 'Garden & Outdoor', icon: require('../assests/plant.png'), key: 'garden' },
        { name: 'Religious Items', icon: require('../assests/categories.png'), key: 'religious' },
      ]
    },
    {
      sectionTitle: 'Fashion & Lifestyle',
      categories: [
        { name: 'Traditional Clothing', icon: require('../assests/thread.png'), key: 'clothing' },
        { name: 'Footwear', icon: require('../assests/plant.png'), key: 'footwear' },
        { name: 'Bags & Purses', icon: require('../assests/plant.png'), key: 'bags' },
        { name: 'Scarves & Shawls', icon: require('../assests/thread.png'), key: 'scarves' },
        { name: 'Traditional Jewelry', icon: require('../assests/heart.png'), key: 'traditional_jewelry' },
        { name: 'Hair Accessories', icon: require('../assests/plant.png'), key: 'hair_accessories' },
        { name: 'Men\'s Accessories', icon: require('../assests/plant.png'), key: 'mens_accessories' },
        { name: 'Kids & Baby', icon: require('../assests/categories.png'), key: 'kids' },
      ]
    },
    {
      sectionTitle: 'Art & Collectibles',
      categories: [
        { name: 'Paintings & Art', icon: require('../assests/HomeDecor.png'), key: 'paintings' },
        { name: 'Sculptures', icon: require('../assests/Furniture.png'), key: 'sculptures' },
        { name: 'Antiques', icon: require('../assests/plant.png'), key: 'antiques' },
        { name: 'Vintage Items', icon: require('../assests/plant.png'), key: 'vintage' },
        { name: 'Musical Instruments', icon: require('../assests/plant.png'), key: 'instruments' },
        { name: 'Books & Manuscripts', icon: require('../assests/plant.png'), key: 'books' },
        { name: 'Coins & Currency', icon: require('../assests/plant.png'), key: 'coins' },
        { name: 'Photography', icon: require('../assests/plant.png'), key: 'photography' },
      ]
    }
  ];

  const handleCategoryPress = (category) => {
    // Navigate to dedicated category products screen
    if (navigation) {
      navigation.navigate('CategoryProducts', { 
        categoryKey: category.key,
        categoryName: category.name,
      });
    }
  };

  const handleSearch = () => {
    // Navigate to search results
    if (navigation) {
      navigation.navigate('Home', { searchQuery: searchText });
    }
  };

  const handleWishlistPress = () => {
    if (navigation) {
      navigation.navigate('Wishlist');
    }
  };

  const handleBackPress = () => {
    if (navigation) {
      navigation.goBack();
    }
  };

  const renderCategoryCard = (category) => (
    <TouchableOpacity
      key={category.key}
      style={styles.categoryCard}
      onPress={() => handleCategoryPress(category)}
      activeOpacity={0.8}
    >
      <View style={styles.categoryImageContainer}>
        <Image
          source={category.icon}
          style={styles.categoryImage}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.categoryName} numberOfLines={2}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );

  const renderCategorySection = (section) => (
    <View key={section.sectionTitle} style={styles.categorySection}>
      <Text style={styles.sectionTitle}>{section.sectionTitle}</Text>
      <View style={styles.categoriesGrid}>
        {section.categories.map(renderCategoryCard)}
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
              source={require('../assests/backIcon.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>All Categories</Text>
          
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

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search categories..."
              placeholderTextColor="#8B4513"
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={handleSearch}
            />
            <TouchableOpacity onPress={handleSearch}>
              <Image
                source={require('../assests/find.png')}
                style={styles.searchIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Content */}
        <ScrollView 
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          {categoriesData.map(renderCategorySection)}
        </ScrollView>

        {/* View Cart Button */}
        {/* <View style={styles.viewCartContainer}>
          <TouchableOpacity style={styles.viewCartButton}>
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
        </View> */}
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
    width: 35,
    height: 35,
    // color: '#8B4513',
    tintColor:"#8B4513",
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#8B4513',
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginLeft: 8,
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    paddingBottom: 100, // Space for view cart button
  },
  categorySection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '30%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.1)',
  },
  categoryImageContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryImage: {
    width: 30,
    height: 30,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B4513',
    textAlign: 'center',
    lineHeight: 16,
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

export default CategoriesScreen;
