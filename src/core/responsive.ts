import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Standard mobile guideline size (iPhone 14 / average Android)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

export const scale = (size: number) => (SCREEN_WIDTH / BASE_WIDTH) * size;
export const verticalScale = (size: number) => (SCREEN_HEIGHT / BASE_HEIGHT) * size;

// Moderate scale prevents fonts/icons from becoming too huge on tablets/iPads
export const ms = (size: number, factor = 0.45) => {
  const scaled = size + (scale(size) - size) * factor;
  return Math.round(PixelRatio.roundToNearestPixel(scaled));
};

export const isSmallDevice = SCREEN_WIDTH < 360;
export { SCREEN_WIDTH, SCREEN_HEIGHT };