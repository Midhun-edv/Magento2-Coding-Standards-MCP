/**
 * Theme Standards Module — Public API
 */

export type { ThemeStandard, ThemeValidationRule, ThemePatternOverride } from './types.js';

export { THEME_PRESETS, HYVA_THEME, LUMA_THEME, BREEZE_THEME, PORTO_THEME } from './presets/index.js';

export {
  getAvailableThemes,
  reloadCustomThemes,
  setActiveTheme,
  getActiveTheme,
  clearActiveTheme,
  getThemesSummary,
  getThemeInfo,
} from './theme-manager.js';

export { loadCustomThemes, getCustomThemeDir } from './custom/loader.js';
