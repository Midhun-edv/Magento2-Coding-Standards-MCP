/**
 * Tools Index
 * Exports all MCP tools for the Magento Coding Standards server.
 */

export { getMagentoPattern } from './get-magento-pattern.js';
export { validateCode, validatePhpCode, validateTemplateCode, validateJsCode, validateLessCode } from './validate-code.js';
export { checkSecurity } from './check-security.js';
export { explainRule, searchRules } from './explain-rule.js';
export { listRules, getRulesSummary } from './list-rules.js';
export { manageTheme } from './manage-theme.js';

// Export types
export type { MagentoPatternResult } from './get-magento-pattern.js';
export type { CodeViolation, ValidationResult } from './validate-code.js';
export type { SecurityIssue, SecurityResult } from './check-security.js';
export type { RuleExplanation } from './explain-rule.js';
export type { ListRulesResult } from './list-rules.js';
export type { ThemeAction, ManageThemeResult } from './manage-theme.js';
