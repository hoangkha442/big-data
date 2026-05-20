import { Color } from '../lib/color'
import { triangle } from '../lib/utils'

import { Theme } from './theme'


// These colors are intentionally not exported from this file, because these
// colors are theme specific, and we want all color values to come from the
// active theme.
enum Colors {
  WHITE = '#FFFFFF',
  OFF_WHITE = '#F6F6F6',
  LIGHT_GRAY = '#BDBDBD',
  GRAY = '#666666',
  DARK_GRAY = '#222222',
  OFF_BLACK = '#111111',
  BLACK = '#000000',
  DARK_BLUE = '#2F80ED',
  PALE_DARK_BLUE = '#8EB7ED',
  GREEN = '#6FCF97',
  YELLOW = '#FEDC62',
  ORANGE = '#FFAC02',
  SECONDARY = '#333333',
}

const C_0 = 0.3
const C_d = 0.1
const L_0 = 0.76
const L_d = 0.15

export function hexToT(hex: string): number | null {
  // Check if the hex string is valid
  if (!/^#[0-9A-F]{6}$/i.test(hex)) {
    return null;
  }

  // Remove # and parse hex value
  const hexValue = parseInt(hex.substring(1), 16);

  // Calculate t as the normalized value between 0 and 1
  const t = hexValue / 16777215; // 16777215 is decimal for FFFFFF in hex
  // console.log('t', hex, t)

  return t;
}

export function tToHex(t: number): string {
  // Ensure t is within the valid range of 0 to 1
  if (t < 0 || t > 1) {
    throw new Error("t must be between 0 and 1");
  }

  // Calculate hex value from t
  const hexDec = Math.round(t * 16777215);
  const hexNor = hexDec.toString(16).padStart(6, '0'); // Ensure the hex string is 6 characters long
  const hexS = `#${hexNor.toUpperCase()}`; // Convert to uppercase for consistency

  return hexS;
}

const colorForBucket = (t: number) => {
  const hex = tToHex(t);
  // const a = Color.fromCSSHex(hex)
  return Color.fromCSSHex(hex)
}

const colorForBucketGLSL = `
vec3 colorForBucket(float t) {
    float hexValue = t * 16777215.0;
    float r = floor(hexValue / 65536.0) / 255.0; 
    float g = floor(mod(hexValue, 65536.0) / 256.0) / 255.0; 
    float b = mod(hexValue, 256.0) / 255.0;

    r = floor(r * 1000.0 + 0.5) / 1000.0;
    g = floor(g * 1000.0 + 0.5) / 1000.0;
    b = floor(b * 1000.0 + 0.5) / 1000.0;
    return vec3(r, g, b);
}
`
const a = `
vec3 colorForBucket(float a, float b, float c) {
return vec3(r, g, b);
}
`


// const colorForBucket = (t: number) => {
//   const x = triangle(30.0 * t)
//   const H = 180.0 * (0.9 * t)
//   const C = C_0 + C_d * x
//   const L = L_0 - L_d * x
//   return Color.fromLumaChromaHue(L, C, H)
// }

// const colorForBucketGLSL = `
//   vec3 colorForBucket(float t) {
//     float x = triangle(30.0 * t);
//     float H = 180.0 * (0.9 * t);
//     float C = ${C_0.toFixed(2)} + ${C_d.toFixed(2)} * x;
//     float L = ${L_0.toFixed(2)} - ${L_d.toFixed(2)} * x;
//     return hcl2rgb(H, C, L);
//   }
// `
// const colorForBucket = (t: number) => {
//   const x = triangle(30.0 * t);
//   const H = 360.0 * t; // Full range from 0 to 360 degrees
//   const C = C_0 + C_d * x; // Adjust Chroma as needed
//   const L = L_0 - L_d * x; // Adjust Luma as needed
//   return Color.fromLumaChromaHue(L, C, H);
// }
// const colorForBucketGLSL = `
// vec3 colorForBucket(float t) {
//   float x = triangle(30.0 * t);
//   float H = 360.0 * t; // Full range from 0 to 360 degrees
//   float C = ${C_0.toFixed(2)} + ${C_d.toFixed(2)} * x; // Adjust Chroma as needed
//   float L = ${L_0.toFixed(2)} - ${L_d.toFixed(2)} * x; // Adjust Luma as needed
//   return hcl2rgb(H, C, L);
// }
// `

export const lightTheme: Theme = {
  fgPrimaryColor: Colors.BLACK,
  fgSecondaryColor: Colors.SECONDARY,

  linkColor: '#0366d6',

  borderColor: 'hsl(0deg 0% 50% / 20%)',

  bgPrimaryColor: Colors.WHITE,
  bgSecondaryColor: Colors.OFF_WHITE,

  altFgPrimaryColor: Colors.WHITE,
  altFgSecondaryColor: Colors.BLACK,

  altBgPrimaryColor: Colors.BLACK,
  altBgSecondaryColor: Colors.DARK_GRAY,

  selectionPrimaryColor: Colors.DARK_BLUE,
  selectionSecondaryColor: Colors.PALE_DARK_BLUE,

  weightColor: Colors.GREEN,

  searchMatchTextColor: Colors.BLACK,
  searchMatchPrimaryColor: Colors.ORANGE,
  searchMatchSecondaryColor: Colors.YELLOW,

  WarningColor: 'rgb(252, 115, 3)',
  WarningBgColor: 'rgba(252, 115, 3,0.2)',

  ErrorColor: 'rgb(176,0,32)',
  ErrorBgColor: 'rgba(176,0,32, 0.2)',

  timelineCursorColor: Colors.DARK_BLUE,
  timelineCursorFgColor: Colors.WHITE,
  timelineCursorBgColor: Colors.DARK_BLUE,

  colorForBucket,
  colorForBucketGLSL,

  fontFamily: `"-apple-system", "Segoe UI", "Helvetica Neue", Arial,"Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", Roboto, monospace`,
}