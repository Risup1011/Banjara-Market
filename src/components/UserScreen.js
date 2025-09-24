import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

const UserScreen = ({ navigation }) => {
  const navigationCards = [
    { id: 1, title: 'Your Orders', icon: '🛍️', onPress: () => navigation.navigate('Orders') },
    { id: 2, title: 'Help & Support', icon: '💬', onPress: () => {} },
    { id: 3, title: 'Your Wishlist', icon: '❤️', onPress: () => navigation.navigate('Wishlist') },
  ];

  const yourInformationOptions = [
    { id: 1, title: 'Your Orders', icon: '🛍️', onPress: () => navigation.navigate('Orders') },
    { id: 2, title: 'Your Wishlist', icon: '❤️', onPress: () => navigation.navigate('Wishlist') },
    { id: 3, title: 'E-Gift Cards', icon: '🎁', onPress: () => {} },
    { id: 4, title: 'Help & Support', icon: '💬', onPress: () => {} },
    { id: 5, title: 'Refunds', icon: '₹', onPress: () => {} },
    { id: 6, title: 'Saved Addresses', icon: '📍', subtitle: '8 Addresses', onPress: () => {} },
    { id: 7, title: 'Profile', icon: '👤', onPress: () => {} },
    { id: 8, title: 'Rewards', icon: '🎁', onPress: () => {} },
    { id: 9, title: 'Payment Management', icon: '💳', onPress: () => {} },
  ];

  const otherInformationOptions = [
    { id: 1, title: 'Change App Icon', icon: '🔲', onPress: () => {} },
    { id: 2, title: 'About', icon: 'ℹ️', onPress: () => {} },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={require('../assests/user1.png')}
            style={styles.profileImage}
          />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>tanushree</Text>
            <Text style={styles.userPhone}>99356 37904</Text>
          </View>
        </View>

        {/* Navigation Cards */}
        <View style={styles.navigationCards}>
          {navigationCards.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={styles.navigationCard}
              onPress={card.onPress}
            >
              <Text style={styles.cardIcon}>{card.icon}</Text>
              <Text style={styles.cardTitle}>{card.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Promotional Banner */}
        <View style={styles.promotionalBanner}>
          <View style={styles.bannerHeader}>
            <View style={styles.dailyBadge}>
              <Text style={styles.dailyText}>daily</Text>
            </View>
          </View>
          <Text style={styles.bannerText}>
            You've saved <Text style={styles.highlightAmount}>₹452</Text> so far with Old Banjara Daily
          </Text>
          <View style={styles.bannerIllustration}>
            <Text style={styles.coinIcon}>🪙</Text>
            <Text style={styles.smallCoins}>₹₹</Text>
          </View>
          <TouchableOpacity style={styles.renewButton}>
            <Text style={styles.renewText}>Renew daily ››</Text>
          </TouchableOpacity>
        </View>

        {/* Cash & Gift Card Section */}
        <View style={styles.cashSection}>
          <View style={styles.cashHeader}>
            <Text style={styles.cashIcon}>💳</Text>
            <Text style={styles.cashTitle}>Old Banjara Cash & Gift Card</Text>
            <Text style={styles.arrow}>›</Text>
          </View>
          <View style={styles.balanceSection}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>₹0</Text>
            <TouchableOpacity style={styles.addBalanceButton}>
              <Text style={styles.addBalanceText}>Add Balance</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Update Available */}
        <View style={styles.updateSection}>
          <Text style={styles.updateIcon}>⚙️</Text>
          <View style={styles.updateInfo}>
            <Text style={styles.updateTitle}>Update Available</Text>
            <Text style={styles.updateSubtitle}>Enjoy a more seamless shopping experience</Text>
          </View>
          <View style={styles.newBadge}>
            <Text style={styles.newText}>New</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </View>

        {/* Your Information Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Information</Text>
        </View>

        <View style={styles.optionsContainer}>
          {yourInformationOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.optionItem}
              onPress={option.onPress}
            >
              <Text style={styles.optionIcon}>{option.icon}</Text>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                {option.subtitle && (
                  <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                )}
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Other Information Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Other Information</Text>
        </View>

        <View style={styles.optionsContainer}>
          {otherInformationOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.optionItem}
              onPress={option.onPress}
            >
              <Text style={styles.optionIcon}>{option.icon}</Text>
              <Text style={styles.optionTitle}>{option.title}</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    marginRight: 15,
  },
  backArrow: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 14,
    color: '#666',
  },
  navigationCards: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  navigationCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
    marginHorizontal: 5,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
  },
  cardIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  promotionalBanner: {
    backgroundColor: '#2E7D32',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
    padding: 20,
    position: 'relative',
  },
  bannerHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  dailyBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dailyText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  bannerText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 15,
    lineHeight: 22,
  },
  highlightAmount: {
    color: '#FFD700',
    fontWeight: 'bold',
  },
  bannerIllustration: {
    position: 'absolute',
    right: 20,
    top: 20,
    alignItems: 'center',
  },
  coinIcon: {
    fontSize: 30,
  },
  smallCoins: {
    fontSize: 12,
    color: '#FFD700',
    marginTop: 5,
  },
  renewButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'center',
  },
  renewText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  cashSection: {
    backgroundColor: '#E8EAF6',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
    padding: 15,
  },
  cashHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cashIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  cashTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  balanceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666',
  },
  balanceAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  addBalanceButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBalanceText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '500',
  },
  updateSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  updateIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  updateInfo: {
    flex: 1,
  },
  updateTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  updateSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  newBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 10,
  },
  newText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  optionsContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  optionIcon: {
    fontSize: 20,
    marginRight: 15,
    width: 25,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  arrow: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
});

export default UserScreen;
