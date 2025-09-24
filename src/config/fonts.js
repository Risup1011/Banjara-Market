// Font configuration for Old Banjara Market App
// Vintage and old-style typography

export const Fonts = {
  // Primary vintage font family - using system fonts
  primary: {
    regular: 'System', // System font for better compatibility
    bold: 'System',
    italic: 'System',
    boldItalic: 'System',
  },
  
  // Secondary font family for variety
  secondary: {
    regular: 'System',
    bold: 'System',
    italic: 'System',
    boldItalic: 'System',
  },
  
  // Display font for headings and titles
  display: {
    regular: 'System',
    bold: 'System',
    italic: 'System',
    boldItalic: 'System',
  },
  
  // Monospace font for special elements
  monospace: {
    regular: 'System',
    bold: 'System',
    italic: 'System',
    boldItalic: 'System',
  }
};

// Font sizes for different text elements
export const FontSizes = {
  // Display sizes
  display: {
    xxl: 32,
    xl: 28,
    lg: 24,
    md: 20,
  },
  
  // Body text sizes
  body: {
    xl: 18,
    lg: 16,
    md: 14,
    sm: 12,
    xs: 10,
  },
  
  // Button text sizes
  button: {
    lg: 18,
    md: 16,
    sm: 14,
  },
  
  // Input text sizes
  input: {
    lg: 16,
    md: 14,
    sm: 12,
  }
};

// Predefined text styles for consistent typography
export const TextStyles = {
  // Display styles
  displayXXL: {
    fontWeight: 'bold',
    fontSize: FontSizes.display.xxl,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  displayXL: {
    fontWeight: 'bold',
    fontSize: FontSizes.display.xl,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  displayLG: {
    fontWeight: 'bold',
    fontSize: FontSizes.display.lg,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  // Heading styles
  heading1: {
    fontWeight: 'bold',
    fontSize: FontSizes.display.lg,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  heading2: {
    fontWeight: 'bold',
    fontSize: FontSizes.display.md,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  heading3: {
    fontWeight: 'bold',
    fontSize: FontSizes.body.xl,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  // Body text styles
  bodyLarge: {
    fontSize: FontSizes.body.xl,
    color: '#333',
    lineHeight: 24,
  },
  
  bodyMedium: {
    fontSize: FontSizes.body.lg,
    color: '#333',
    lineHeight: 22,
  },
  
  bodySmall: {
    fontSize: FontSizes.body.md,
    color: '#666',
    lineHeight: 20,
  },
  
  // Button text styles
  buttonLarge: {
    fontWeight: 'bold',
    fontSize: FontSizes.button.lg,
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  buttonMedium: {
    fontWeight: 'bold',
    fontSize: FontSizes.button.md,
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  buttonSmall: {
    fontWeight: 'bold',
    fontSize: FontSizes.button.sm,
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  // Input text styles
  inputLarge: {
    fontSize: FontSizes.input.lg,
    color: '#333',
  },
  
  inputMedium: {
    fontSize: FontSizes.input.md,
    color: '#333',
  },
  
  // Label styles
  label: {
    fontWeight: 'bold',
    fontSize: FontSizes.body.md,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  
  // Caption styles
  caption: {
    fontSize: FontSizes.body.sm,
    color: '#999',
    fontStyle: 'italic',
  },
  
  // Link styles
  link: {
    fontSize: FontSizes.body.md,
    color: '#8B4513',
    textDecorationLine: 'underline',
  },
  
  // White text styles (for overlays)
  whiteText: {
    fontSize: FontSizes.body.lg,
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  
  whiteTextLarge: {
    fontWeight: 'bold',
    fontSize: FontSizes.body.xl,
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  
  // Vintage decorative text
  vintage: {
    fontSize: FontSizes.display.lg,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 1,
  },
  
  // Ornamental text for special elements
  ornamental: {
    fontSize: FontSizes.display.md,
    color: '#8B4513',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    letterSpacing: 0.5,
    fontStyle: 'italic',
  }
};

// Utility function to get font weight
export const getFontWeight = (weight = 'regular') => {
  const weightMap = {
    regular: 'normal',
    bold: 'bold',
    italic: 'normal',
    boldItalic: 'bold',
  };
  return weightMap[weight] || 'normal';
};

// Utility function to create custom text style
export const createTextStyle = (baseStyle, overrides = {}) => {
  return {
    ...baseStyle,
    ...overrides,
  };
};
