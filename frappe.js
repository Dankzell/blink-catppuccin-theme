// Catppuccin Frappe for Blink Shell
// https://catppuccin.com/palette
// drop this in Blink > Settings > Appearance > New Theme

// core Frappe colors
const crust     = '#232634';
const mantle    = '#292c3c';
const base      = '#303446'; // bg
const surface0  = '#414559';
const overlay0  = '#737994';

const text      = '#c6d0f5'; // fg
const subtext1  = '#b5bfe2';

const rosewater = '#f2d5cf';
const flamingo  = '#eebebe';
const pink      = '#f4b8e4';
const mauve     = '#ca9ee6';
const red       = '#e78284';
const maroon    = '#ea999c';
const peach     = '#ef9f76';
const yellow    = '#e5c890';
const green     = '#a6d189';
const teal      = '#81c8be';
const sky       = '#99d1db';
const sapphire  = '#85c1dc';
const blue      = '#8caaee';
const lavender  = '#babbf1';

// Blink wants 16 colors in this order:
// [black, red, green, yellow, blue, magenta, cyan, white,
//  lightBlack, lightRed, lightGreen, lightYellow,
//  lightBlue, lightMagenta, lightCyan, lightWhite]

// normal (dark) ANSI
const black       = crust;      // 0
const ansiRed     = red;        // 1
const ansiGreen   = green;      // 2
const ansiYellow  = yellow;     // 3
const ansiBlue    = blue;       // 4
const ansiMagenta = mauve;      // 5
const ansiCyan    = teal;       // 6
const ansiWhite   = text;       // 7

// bright ANSI (use other Frappe accents)
const brightBlack   = overlay0; // 8
const brightRed     = maroon;   // 9
const brightGreen   = teal;     // 10 (no lighter green in palette, teal is close)
const brightYellow  = peach;    // 11
const brightBlue    = sapphire; // 12
const brightMagenta = pink;     // 13
const brightCyan    = sky;      // 14
const brightWhite   = rosewater;// 15

t.prefs_.set('color-palette-overrides', [
  black, ansiRed, ansiGreen, ansiYellow,
  ansiBlue, ansiMagenta, ansiCyan, ansiWhite,
  brightBlack, brightRed, brightGreen, brightYellow,
  brightBlue, brightMagenta, brightCyan, brightWhite
]);

// foreground / background
t.prefs_.set('foreground-color', text);
t.prefs_.set('background-color', base);

// cursor
t.prefs_.set('cursor-color', 'rgba(186, 187, 241, 0.85)'); // lavender, slightly transparent
t.prefs_.set('cursor-blink', true);
