import React, { createContext, useContext, useState } from 'react';
import CustomPopup from '../components/CustomPopup';

const PopupContext = createContext();

export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error('usePopup must be used within a PopupProvider');
  }
  return context;
};

export const PopupProvider = ({ children }) => {
  const [popupState, setPopupState] = useState({
    visible: false,
    type: 'alert',
    title: '',
    message: '',
    confirmText: 'OK',
    cancelText: 'Cancel',
    onConfirm: null,
    onCancel: null,
    children: null,
    animationType: 'fade',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    popupStyle: null,
    titleStyle: null,
    messageStyle: null,
    buttonStyle: null,
    confirmButtonStyle: null,
    cancelButtonStyle: null,
    confirmTextStyle: null,
    cancelTextStyle: null,
    showCloseButton: true,
    closeOnBackdrop: true,
    keyboardDismiss: true,
  });

  const showPopup = (config) => {
    setPopupState(prev => ({
      ...prev,
      ...config,
      visible: true,
    }));
  };

  const hidePopup = () => {
    setPopupState(prev => ({
      ...prev,
      visible: false,
    }));
  };

  // Convenience methods for different popup types
  const showAlert = (title, message, onConfirm, options = {}) => {
    showPopup({
      type: 'alert',
      title,
      message,
      onConfirm,
      ...options,
    });
  };

  const showConfirm = (title, message, onConfirm, onCancel, options = {}) => {
    showPopup({
      type: 'confirm',
      title,
      message,
      onConfirm,
      onCancel,
      ...options,
    });
  };

  const showCustom = (children, options = {}) => {
    showPopup({
      type: 'custom',
      children,
      ...options,
    });
  };

  const value = {
    showPopup,
    hidePopup,
    showAlert,
    showConfirm,
    showCustom,
    popupState,
  };

  return (
    <PopupContext.Provider value={value}>
      {children}
      <CustomPopup
        visible={popupState.visible}
        onClose={hidePopup}
        type={popupState.type}
        title={popupState.title}
        message={popupState.message}
        confirmText={popupState.confirmText}
        cancelText={popupState.cancelText}
        onConfirm={popupState.onConfirm}
        onCancel={popupState.onCancel}
        children={popupState.children}
        animationType={popupState.animationType}
        backgroundColor={popupState.backgroundColor}
        popupStyle={popupState.popupStyle}
        titleStyle={popupState.titleStyle}
        messageStyle={popupState.messageStyle}
        buttonStyle={popupState.buttonStyle}
        confirmButtonStyle={popupState.confirmButtonStyle}
        cancelButtonStyle={popupState.cancelButtonStyle}
        confirmTextStyle={popupState.confirmTextStyle}
        cancelTextStyle={popupState.cancelTextStyle}
        showCloseButton={popupState.showCloseButton}
        closeOnBackdrop={popupState.closeOnBackdrop}
        keyboardDismiss={popupState.keyboardDismiss}
      />
    </PopupContext.Provider>
  );
};
