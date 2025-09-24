import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OrdersScreen = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Sample orders data
  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 89,
      items: [
        {
          id: 1,
          name: 'Handcrafted Wooden Bowl Set',
          price: 9,
          quantity: 2,
          image: require('../assests/plates.png'),
        },
        {
          id: 2,
          name: 'Vintage Brass Table Lamp',
          price: 24,
          quantity: 1,
          image: require('../assests/Lights.png'),
        },
        {
          id: 3,
          name: 'Traditional Handwoven Rug',
          price: 21,
          quantity: 1,
          image: require('../assests/HomeDecor.png'),
        },
      ],
      deliveryAddress: '123 Main Street, City, State 12345',
      trackingNumber: 'TRK123456789',
    },
    {
      id: 'ORD-002',
      date: '2024-01-12',
      status: 'Shipped',
      total: 65,
      items: [
        {
          id: 4,
          name: 'Antique Wooden Chair',
          price: 35,
          quantity: 1,
          image: require('../assests/Furniture.png'),
        },
        {
          id: 5,
          name: 'Premium Ceramic Dinner Set',
          price: 45,
          quantity: 1,
          image: require('../assests/plates.png'),
        },
      ],
      deliveryAddress: '456 Oak Avenue, City, State 12345',
      trackingNumber: 'TRK987654321',
    },
    {
      id: 'ORD-003',
      date: '2024-01-10',
      status: 'Processing',
      total: 42,
      items: [
        {
          id: 6,
          name: 'Handwoven Cotton Curtains',
          price: 28,
          quantity: 1,
          image: require('../assests/HomeDecor.png'),
        },
        {
          id: 7,
          name: 'Vintage Wooden Coffee Table',
          price: 65,
          quantity: 1,
          image: require('../assests/Furniture.png'),
        },
      ],
      deliveryAddress: '789 Pine Road, City, State 12345',
      trackingNumber: 'TRK456789123',
    },
    {
      id: 'ORD-004',
      date: '2024-01-08',
      status: 'Cancelled',
      total: 35,
      items: [
        {
          id: 8,
          name: 'Artisan Brass Pendant Light',
          price: 35,
          quantity: 1,
          image: require('../assests/Lights.png'),
        },
      ],
      deliveryAddress: '321 Elm Street, City, State 12345',
      trackingNumber: 'TRK789123456',
    },
  ];

  const filterOptions = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return '#4CAF50';
      case 'Shipped':
        return '#2196F3';
      case 'Processing':
        return '#FF9800';
      case 'Cancelled':
        return '#F44336';
      default:
        return '#8B4513';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered':
        return '✅';
      case 'Shipped':
        return '🚚';
      case 'Processing':
        return '⏳';
      case 'Cancelled':
        return '❌';
      default:
        return '📦';
    }
  };

  const filteredOrders = selectedFilter === 'All' 
    ? orders 
    : orders.filter(order => order.status === selectedFilter);

  const handleOrderPress = (order) => {
    Alert.alert(
      'Order Details',
      `Order ID: ${order.id}\nStatus: ${order.status}\nTotal: ₹${order.total}\nTracking: ${order.trackingNumber}`,
      [
        { text: 'OK', style: 'default' },
        { text: 'Track Order', onPress: () => handleTrackOrder(order) },
      ]
    );
  };

  const handleTrackOrder = (order) => {
    Alert.alert(
      'Track Order',
      `Tracking Number: ${order.trackingNumber}\nStatus: ${order.status}\nDelivery Address: ${order.deliveryAddress}`,
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handleReorder = (order) => {
    Alert.alert(
      'Reorder',
      `Add all items from order ${order.id} to cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add to Cart', onPress: () => console.log('Items added to cart') },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Image
              source={require('../assests/backIcon.png')}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Orders</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScrollContent}
          >
            {filterOptions.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterTab,
                  selectedFilter === filter && styles.filterTabActive
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text style={[
                  styles.filterTabText,
                  selectedFilter === filter && styles.filterTabTextActive
                ]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>

      {/* Orders List */}
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filteredOrders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Orders Found</Text>
            <Text style={styles.emptySubtitle}>
              {selectedFilter === 'All' 
                ? "You haven't placed any orders yet"
                : `No ${selectedFilter.toLowerCase()} orders found`
              }
            </Text>
            <TouchableOpacity 
              style={styles.shopNowButton}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.shopNowText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredOrders.map((order) => (
            <TouchableOpacity
              key={order.id}
              style={styles.orderCard}
              onPress={() => handleOrderPress(order)}
            >
              {/* Order Header */}
              <View style={styles.orderHeader}>
                <View style={styles.orderInfo}>
                  <Text style={styles.orderId}>Order #{order.id}</Text>
                  <Text style={styles.orderDate}>{order.date}</Text>
                </View>
                <View style={styles.orderStatus}>
                  <Text style={styles.statusIcon}>{getStatusIcon(order.status)}</Text>
                  <Text style={[
                    styles.statusText,
                    { color: getStatusColor(order.status) }
                  ]}>
                    {order.status}
                  </Text>
                </View>
              </View>

              {/* Order Items */}
              <View style={styles.orderItems}>
                {order.items.slice(0, 3).map((item, index) => (
                  <View key={index} style={styles.orderItem}>
                    <Image source={item.image} style={styles.itemImage} />
                    <View style={styles.itemDetails}>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.name}
                      </Text>
                      <Text style={styles.itemQuantity}>
                        Qty: {item.quantity}
                      </Text>
                    </View>
                    <Text style={styles.itemPrice}>₹{item.price}</Text>
                  </View>
                ))}
                {order.items.length > 3 && (
                  <Text style={styles.moreItems}>
                    +{order.items.length - 3} more items
                  </Text>
                )}
              </View>

              {/* Order Footer */}
              <View style={styles.orderFooter}>
                <View style={styles.orderTotal}>
                  <Text style={styles.totalLabel}>Total:</Text>
                  <Text style={styles.totalAmount}>₹{order.total}</Text>
                </View>
                <View style={styles.orderActions}>
                  {order.status === 'Delivered' && (
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleReorder(order)}
                    >
                      <Text style={styles.actionButtonText}>Reorder</Text>
                    </TouchableOpacity>
                  )}
                  {order.status !== 'Cancelled' && (
                    <TouchableOpacity
                      style={[styles.actionButton, styles.trackButton]}
                      onPress={() => handleTrackOrder(order)}
                    >
                      <Text style={[styles.actionButtonText, styles.trackButtonText]}>
                        Track
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8DC',
  },
  safeArea: {
    backgroundColor: '#FFF8DC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(139, 69, 19, 0.2)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#8B4513',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  placeholder: {
    width: 40,
  },
  filterContainer: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(139, 69, 19, 0.1)',
  },
  filterScrollContent: {
    paddingHorizontal: 20,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.3)',
  },
  filterTabActive: {
    backgroundColor: '#8B4513',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B4513',
  },
  filterTabTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8B4513',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.7,
  },
  shopNowButton: {
    backgroundColor: '#8B4513',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  shopNowText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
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
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  orderDate: {
    fontSize: 14,
    color: '#8B4513',
    opacity: 0.7,
    marginTop: 2,
  },
  orderStatus: {
    alignItems: 'flex-end',
  },
  statusIcon: {
    fontSize: 20,
    marginBottom: 5,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  orderItems: {
    marginBottom: 15,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B4513',
    marginBottom: 2,
  },
  itemQuantity: {
    fontSize: 12,
    color: '#8B4513',
    opacity: 0.7,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  moreItems: {
    fontSize: 12,
    color: '#8B4513',
    opacity: 0.7,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 5,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(139, 69, 19, 0.1)',
  },
  orderTotal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4513',
    marginRight: 8,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  orderActions: {
    flexDirection: 'row',
  },
  actionButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    borderWidth: 1,
    borderColor: '#8B4513',
    marginLeft: 10,
  },
  trackButton: {
    backgroundColor: '#8B4513',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B4513',
  },
  trackButtonText: {
    color: '#FFFFFF',
  },
});

export default OrdersScreen;
