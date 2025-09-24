import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { usePopup as usePopupContext } from '../context/PopupContext';

// Custom hook that provides additional convenience methods
export const usePopup = () => {
  const {
    showPopup,
    hidePopup,
    showAlert,
    showConfirm,
    showCustom,
    popupState,
  } = usePopupContext();

  // Success popup with green styling
  const showSuccess = (title, message, onConfirm, options = {}) => {
    showAlert(title, message, onConfirm, {
      confirmButtonStyle: { backgroundColor: '#4CAF50' },
      ...options,
    });
  };

  // Error popup with red styling
  const showError = (title, message, onConfirm, options = {}) => {
    showAlert(title, message, onConfirm, {
      confirmButtonStyle: { backgroundColor: '#F44336' },
      ...options,
    });
  };

  // Warning popup with orange styling
  const showWarning = (title, message, onConfirm, options = {}) => {
    showAlert(title, message, onConfirm, {
      confirmButtonStyle: { backgroundColor: '#FF9800' },
      ...options,
    });
  };

  // Info popup with blue styling
  const showInfo = (title, message, onConfirm, options = {}) => {
    showAlert(title, message, onConfirm, {
      confirmButtonStyle: { backgroundColor: '#2196F3' },
      ...options,
    });
  };

  // Loading popup (custom type)
  const showLoading = (message = 'Loading...', options = {}) => {
    showCustom(
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8B4513" />
        <Text style={styles.loadingText}>{message}</Text>
      </View>,
      {
        closeOnBackdrop: false,
        showCloseButton: false,
        ...options,
      }
    );
  };

  // Input popup (custom type)
  const showInput = (title, placeholder, onConfirm, onCancel, options = {}) => {
    const [inputValue, setInputValue] = useState('');
    
    showCustom(
      <View style={styles.inputContainer}>
        <Text style={styles.inputTitle}>{title}</Text>
        <TextInput
          style={styles.textInput}
          placeholder={placeholder}
          value={inputValue}
          onChangeText={setInputValue}
          autoFocus
        />
        <View style={styles.inputButtonContainer}>
          <TouchableOpacity
            style={[styles.inputButton, styles.cancelInputButton]}
            onPress={() => {
              if (onCancel) onCancel();
              hidePopup();
            }}
          >
            <Text style={styles.cancelInputText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.inputButton, styles.confirmInputButton]}
            onPress={() => {
              if (onConfirm) onConfirm(inputValue);
              hidePopup();
            }}
          >
            <Text style={styles.confirmInputText}>Confirm</Text>
          </TouchableOpacity>
        </View>
      </View>,
      {
        ...options,
      }
    );
  };

  return {
    // Original methods
    showPopup,
    hidePopup,
    showAlert,
    showConfirm,
    showCustom,
    popupState,
    
    // Convenience methods
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showLoading,
    showInput,
  };
};

// Styles for the custom popup types
const styles = StyleSheet.create({
  loadingContainer: {
    padding: 30,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },
  inputContainer: {
    padding: 20,
    minWidth: 300,
  },
  inputTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  inputButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  inputButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  cancelInputButton: {
    backgroundColor: '#ccc',
    marginRight: 10,
  },
  confirmInputButton: {
    backgroundColor: '#8B4513',
    marginLeft: 10,
  },
  cancelInputText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmInputText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
