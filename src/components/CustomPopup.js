import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const CustomPopup = ({
  visible,
  onClose,
  type = 'alert', // 'alert', 'confirm', 'custom'
  title,
  message,
  confirmText = 'OK',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  children,
  animationType = 'fade', // 'fade', 'slide', 'scale'
  backgroundColor = 'rgba(0, 0, 0, 0.5)',
  popupStyle,
  titleStyle,
  messageStyle,
  buttonStyle,
  confirmButtonStyle,
  cancelButtonStyle,
  confirmTextStyle,
  cancelTextStyle,
  showCloseButton = true,
  closeOnBackdrop = true,
  keyboardDismiss = true,
}) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    if (visible) {
      showAnimation();
    } else {
      hideAnimation();
    }
  }, [visible]);

  const showAnimation = () => {
    if (animationType === 'fade') {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else if (animationType === 'scale') {
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }).start();
    } else if (animationType === 'slide') {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  const hideAnimation = () => {
    if (animationType === 'fade') {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else if (animationType === 'scale') {
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else if (animationType === 'slide') {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleClose = () => {
    hideAnimation();
    setTimeout(() => {
      onClose();
    }, 200);
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    handleClose();
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    handleClose();
  };

  const handleBackdropPress = () => {
    if (closeOnBackdrop) {
      handleClose();
    }
  };

  const renderContent = () => {
    if (type === 'custom' && children) {
      return children;
    }

    return (
      <View style={[styles.popupContent, popupStyle]}>
        {title && (
          <Text style={[styles.title, titleStyle]}>{title}</Text>
        )}
        
        {message && (
          <Text style={[styles.message, messageStyle]}>{message}</Text>
        )}

        <View style={styles.buttonContainer}>
          {type === 'confirm' && (
            <TouchableOpacity
              style={[styles.button, styles.cancelButton, buttonStyle, cancelButtonStyle]}
              onPress={handleCancel}
            >
              <Text style={[styles.buttonText, styles.cancelText, cancelTextStyle]}>
                {cancelText}
              </Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={[
              styles.button,
              type === 'confirm' ? styles.confirmButton : styles.alertButton,
              buttonStyle,
              confirmButtonStyle,
            ]}
            onPress={handleConfirm}
          >
            <Text style={[styles.buttonText, styles.confirmText, confirmTextStyle]}>
              {confirmText}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const getAnimationStyle = () => {
    if (animationType === 'fade') {
      return {
        opacity: fadeAnim,
      };
    } else if (animationType === 'scale') {
      return {
        transform: [{ scale: scaleAnim }],
      };
    } else if (animationType === 'slide') {
      return {
        transform: [{ translateY: slideAnim }],
      };
    }
    return {};
  };

  if (!visible) return null;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback
        onPress={keyboardDismiss ? Keyboard.dismiss : undefined}
      >
        <View style={[styles.overlay, { backgroundColor }]}>
          <TouchableWithoutFeedback onPress={handleBackdropPress}>
            <View style={styles.backdrop} />
          </TouchableWithoutFeedback>
          
          <Animated.View
            style={[
              styles.popupContainer,
              getAnimationStyle(),
            ]}
          >
            {showCloseButton && (
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleClose}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            )}
            
            {renderContent()}
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  popupContainer: {
    backgroundColor: 'rgb(255, 253, 208)',
    borderRadius: 12,
    padding: 0,
    margin: 20,
    maxWidth: width * 0.9,
    maxHeight: height * 0.8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  popupContent: {
    padding: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 15,
    zIndex: 1,
    padding: 5,
  },
  closeButtonText: {
    fontSize: 24,
    color: '#666',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#8B4513',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  alertButton: {
    backgroundColor: '#8B4513',
  },
  confirmButton: {
    backgroundColor: '#8B4513',
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#8B4513',
    marginRight: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  confirmText: {
    color: 'white',
  },
  cancelText: {
    color: '#8B4513',
  },
});

export default CustomPopup;
