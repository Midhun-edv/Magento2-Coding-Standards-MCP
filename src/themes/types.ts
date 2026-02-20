/**
 * Theme-Specific Coding Standards - Type Definitions
 */

export interface ThemeValidationRule {
  /** Regex pattern to detect the violation */
  pattern: string;
  /** File types this rule applies to */
  fileTypes: Array<'php' | 'phtml' | 'js' | 'less' | 'css'>;
  /** Severity 1-10 */
  severity: number;
  /** Error or warning */
  type: 'error' | 'warning';
  /** Human-readable message shown when pattern matches */
  message: string;
  /** Rule identifier, e.g., 'Hyva.JS.NoJQuery' */
  rule: string;
  /** Fix suggestion */
  suggestion?: string;
  /** 'discourage' means flag the pattern as something to avoid */
  mode: 'discourage';
}

export interface ThemePatternOverride {
  /** Task keyword this override applies to (matches TASK_PATTERNS keys) */
  taskKeyword: string;
  /** Replacement correctPattern text */
  correctPattern: string;
  /** Replacement example code */
  example: string;
  /** Additional avoidPatterns to append */
  avoidPatterns: Array<{ pattern: string; reason: string }>;
  /** Additional explanation text */
  explanation: string;
}

export interface ThemeStandard {
  /** Unique theme identifier */
  id: string;
  /** Display name */
  name: string;
  /** Version of this standard definition */
  version: string;
  /** Short description */
  description: string;
  /** Validation rules that layer on top of base Magento rules */
  validationRules: ThemeValidationRule[];
  /** Pattern overrides/additions for get_magento_pattern */
  patternOverrides: ThemePatternOverride[];
  /** General best practices */
  bestPractices: string[];
  /** Technologies used by this theme */
  technologies: {
    use: string[];
    avoid: string[];
  };
}
