import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const ProductCard = ({
  product,
  onPress,
  onAddToCart,
  onAddToWishlist,
  onViewDetails,
  showWishlistButton = true,
  showCartButton = true,
  showDetailsButton = true,
  cardWidth = (width - 60) / 2, // Default to 2 columns
  cardHeight = 280,
  imageHeight = 140,
  style,
}) => {
  const {
    id,
    title,
    price,
    originalPrice,
    image,
    category,
    rating,
    isInWishlist = false,
    isInCart = false,
    discount,
    quantity,
    savings,
    deliveryTime,
  } = product;

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleAddToWishlist = () => {
    if (onAddToWishlist) {
      onAddToWishlist(product);
    }
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(product);
    }
  };

  const handleCardPress = () => {
    if (onPress) {
      onPress(product);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { width: cardWidth, height: cardHeight }, style]}
      onPress={handleCardPress}
      activeOpacity={0.8}
    >
      {/* Product Image Container */}
      <View style={[styles.imageContainer, { height: imageHeight }]}>
        <Image
          source={typeof image === 'string' ? { uri: image } : image}
          style={styles.productImage}
          resizeMode="cover"
        />
        
        {/* Savings Sticker */}
        {savings && (
          <View style={styles.savingsSticker}>
            <Text style={styles.savingsStickerText}>SAVE ₹{savings}</Text>
          </View>
        )}
        
        {/* Product Name Overlay */}
        <View style={styles.productNameOverlay}>
          <Text style={styles.productNameText} numberOfLines={1} ellipsizeMode="tail">
            {title}
          </Text>
        </View>
      </View>

      {/* Product Info */}
      <View style={styles.productInfo}>
        {/* Price Container with Icons */}
        <View style={styles.priceRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>₹{price}</Text>
            {originalPrice && originalPrice > price && (
              <Text style={styles.originalPrice}>₹{originalPrice}</Text>
            )}
          </View>
          
          {/* Action Icons */}
          <View style={styles.actionIcons}>
            {showWishlistButton && (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={handleAddToWishlist}
                activeOpacity={0.7}
              >
                <Image
                  source={require('../assests/heart.png')}
                  style={[
                    styles.actionIcon,
                    isInWishlist && styles.wishlistIconActive
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
            
            {showCartButton && (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={handleAddToCart}
                activeOpacity={0.7}
              >
                <Image
                  source={require('../assests/Cart.png')}
                  style={[
                    styles.actionIcon,
                    isInCart && styles.cartIconActive
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
        
        {/* Quantity */}
        {quantity && (
          <Text style={styles.quantityText}>{quantity}</Text>
        )}
        
        
      </View>

    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    margin: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.2)',
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  savingsSticker: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
  savingsStickerText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  productNameOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  productNameText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 16,
  },
  productInfo: {
    padding: 12,
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  originalPrice: {
    fontSize: 14,
    color: '#8B4513',
    opacity: 0.6,
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  actionIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.3)',
  },
  actionIcon: {
    width: 16,
    height: 16,
    tintColor: '#8B4513',
  },
  wishlistIconActive: {
    tintColor: '#FF6B6B',
  },
  cartIconActive: {
    tintColor: '#4CAF50',
  },
  quantityText: {
    fontSize: 12,
    color: '#8B4513',
    opacity: 0.7,
    marginBottom: 8,
  },
  deliveryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  deliveryText: {
    fontSize: 12,
    color: '#8B4513',
    opacity: 0.7,
  },
});

export default ProductCard;
