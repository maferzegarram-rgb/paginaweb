// Casa Pardo brand tokens (source of truth: marketing-studio/brand/tokens.json).
// Keep in sync with the website's tokens.css. Do not invent new colors or fonts.
// Fonts are self-hosted (public/fonts, copied from brand/fonts) so renders work
// offline and are identical on every machine.
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

loadFont({family: 'Playfair Display', url: staticFile('fonts/PlayfairDisplay-Regular.woff2'), weight: '400'});
loadFont({family: 'Montserrat', url: staticFile('fonts/Montserrat-Variable.woff2'), weight: '100 900'});
const playfair = {fontFamily: '"Playfair Display"'};
const montserrat = {fontFamily: 'Montserrat'};

export const color = {
  marfil: '#F7F5F0',
  beigeCalido: '#E8DFD2',
  taupe: '#C1A898',
  marronTierra: '#8A7865',
  marronProfundo: '#6F5F4E',
  carbon: '#34332F',
};

export const font = {
  display: `${playfair.fontFamily}, Georgia, serif`,
  sans: `${montserrat.fontFamily}, system-ui, sans-serif`,
};

// Labels and buttons: uppercase, 0.12em tracking (BRANDING.md).
export const labelStyle = {
  fontFamily: font.sans,
  fontWeight: 600,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.12em',
};
