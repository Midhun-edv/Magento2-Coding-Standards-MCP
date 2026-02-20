/**
 * Porto Theme Coding Standards Preset
 * Technology: Luma-based + Porto-specific widgets and LESS variables
 * Porto is a commercial Luma child theme with its own conventions.
 * Reference: https://www.portotheme.com/magento2/porto/documentation/
 */

import { ThemeStandard } from '../types.js';

export const PORTO_THEME: ThemeStandard = {
  id: 'porto',
  name: 'Porto Theme',
  version: '1.0.0',
  description: 'Standards for Porto-based Magento themes. Porto extends Luma with its own widgets, LESS variables, and layout conventions. Always use a Porto child theme — never modify core Porto files.',
  technologies: {
    use: [
      'RequireJS (define(), require()) — inherited from Luma',
      'jQuery and jQuery UI widgets — inherited from Luma',
      'KnockoutJS — inherited from Luma',
      'LESS with Porto variables (@porto__*, @theme__*)',
      'Porto child theme pattern (Smartwave/porto_child)',
      'Porto LESS variables for colors, fonts, layout',
      'Porto-specific layout handles and containers',
      'Porto widget system (Porto slider, Porto grid, etc.)',
      'data-mage-init for JS initialization',
      'Porto admin configuration for theme options',
    ],
    avoid: [
      'Modifying core Porto files (Smartwave/porto/)',
      'Overriding Porto LESS variables outside _extend.less',
      'Hardcoded colors/fonts (use Porto LESS variables)',
      'Direct modifications to Porto layout XML',
      'Bypassing Porto admin settings with hardcoded values',
      'Alpine.js or TailwindCSS (Porto uses Luma stack)',
    ],
  },
  validationRules: [
    {
      pattern: 'Smartwave/porto/(?!_child)',
      fileTypes: ['php', 'phtml', 'less'],
      severity: 8,
      type: 'warning',
      message: 'Direct reference to core Porto theme detected. Always use a Porto child theme (Smartwave/porto_child) to preserve upgradeability.',
      rule: 'Porto.Theme.UseChildTheme',
      suggestion: 'Create customizations in Smartwave/porto_child or your own child theme. Override files in your child theme instead of editing core Porto.',
      mode: 'discourage',
    },
    {
      pattern: '#[0-9a-fA-F]{3,8}\\b|rgb\\s*\\(|rgba\\s*\\(',
      fileTypes: ['less', 'css'],
      severity: 6,
      type: 'warning',
      message: 'Hardcoded color value detected. Use Porto LESS variables for consistent theming and easier admin customization.',
      rule: 'Porto.LESS.UseVariables',
      suggestion: 'Use Porto LESS variables: @theme__color__primary, @theme__color__secondary, @color-white, @color-gray20, etc.',
      mode: 'discourage',
    },
    {
      pattern: 'font-family\\s*:(?!.*@)',
      fileTypes: ['less', 'css'],
      severity: 6,
      type: 'warning',
      message: 'Hardcoded font-family detected. Use Porto LESS variables for fonts to maintain consistency with Porto admin settings.',
      rule: 'Porto.LESS.UseFontVariables',
      suggestion: 'Use @font-family__base, @font-family__heading, or Porto-specific font variables.',
      mode: 'discourage',
    },
    {
      pattern: '\\bwindow\\.\\w+\\s*=',
      fileTypes: ['js'],
      severity: 7,
      type: 'warning',
      message: 'Global variable detected. Porto inherits Luma conventions — use RequireJS modules.',
      rule: 'Porto.JS.NoGlobalVars',
      suggestion: 'Wrap code in define() or require() blocks. Porto uses the same RequireJS module system as Luma.',
      mode: 'discourage',
    },
  ],
  patternOverrides: [
    {
      taskKeyword: 'template structure',
      correctPattern: 'Porto child theme template with Porto LESS classes and data-mage-init',
      example: `<?php
declare(strict_types=1);

use Magento\\Framework\\Escaper;
use Magento\\Framework\\View\\Element\\Template;

/** @var Template $block */
/** @var Escaper $escaper */

$viewModel = $block->getData('viewModel');
?>

<!-- Porto: Child theme template -->
<!-- File: app/design/frontend/Smartwave/porto_child/Vendor_Module/templates/my-template.phtml -->
<div class="my-component porto-widget" data-mage-init='{"Vendor_Module/js/my-component": {}}'>
    <h2 class="my-component-title">
        <?= $escaper->escapeHtml($viewModel->getTitle()) ?>
    </h2>

    <div class="porto-grid porto-grid-3">
        <?php foreach ($viewModel->getItems() as $item): ?>
            <div class="porto-grid-item">
                <div class="porto-card">
                    <img src="<?= $escaper->escapeUrl($item->getImageUrl()) ?>"
                         alt="<?= $escaper->escapeHtmlAttr($item->getName()) ?>"
                         class="porto-card-image" loading="lazy" />
                    <div class="porto-card-body">
                        <h3 class="porto-card-title">
                            <?= $escaper->escapeHtml($item->getName()) ?>
                        </h3>
                        <a href="<?= $escaper->escapeUrl($item->getUrl()) ?>"
                           class="action primary">
                            <?= $escaper->escapeHtml(__('View Details')) ?>
                        </a>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>`,
      avoidPatterns: [
        { pattern: 'Editing Smartwave/porto/ directly', reason: 'Always customize in child theme' },
        { pattern: 'TailwindCSS classes', reason: 'Porto uses LESS with its own class system' },
      ],
      explanation: 'Porto templates follow Luma conventions. Always create templates in your child theme directory. Use Porto CSS classes (porto-grid, porto-card, etc.) for layout consistency.',
    },
    {
      taskKeyword: 'less css',
      correctPattern: 'Use Porto LESS variables in _extend.less of child theme',
      example: `// Porto: Child theme LESS customization
// File: app/design/frontend/Smartwave/porto_child/web/css/source/_extend.less

// Override Porto variables (don't edit Porto core files)
@theme__color__primary: #2196F3;
@theme__color__secondary: #FF9800;
@font-family__base: 'Open Sans', sans-serif;
@font-family__heading: 'Montserrat', sans-serif;

// Custom component styles using Porto variables
.my-component {
    .lib-css(background-color, @page__background-color);
    .lib-css(padding, @indent__base);

    &-title {
        .lib-css(color, @theme__color__primary);
        .lib-css(font-family, @font-family__heading);
        .lib-font-size(24);
        .lib-css(margin-bottom, @indent__m);
    }
}

// Porto grid customization
.porto-grid {
    &.porto-grid-3 {
        .my-component & {
            .lib-css(gap, @indent__s);
        }
    }
}

// Responsive overrides
.media-width(@extremum, @break) when (@extremum = 'max') and (@break = @screen__m) {
    .my-component {
        .lib-css(padding, @indent__s);
    }

    .porto-grid-3 {
        grid-template-columns: 1fr;
    }
}`,
      avoidPatterns: [
        { pattern: 'Editing _theme.less in Porto core', reason: 'Override variables in child theme _extend.less' },
        { pattern: 'Hardcoded hex colors', reason: 'Use @theme__color__* variables for admin configurability' },
      ],
      explanation: 'Porto customizations go in the child theme _extend.less file. Override Porto LESS variables here for admin-configurable theming. Use Magento UI Library mixins (.lib-css, .lib-font-size) for consistent output.',
    },
    {
      taskKeyword: 'requirejs module',
      correctPattern: 'Standard RequireJS module (same as Luma) in child theme',
      example: `// Porto: RequireJS module in child theme
// File: app/design/frontend/Smartwave/porto_child/web/js/my-component.js
define([
    'jquery',
    'mage/translate'
], function ($, $t) {
    'use strict';

    return function (config, element) {
        var $element = $(element);
        var options = $.extend({
            animationSpeed: 300
        }, config);

        $element.on('click', '[data-action]', function (e) {
            e.preventDefault();
            var action = $(this).data('action');

            if (action === 'toggle') {
                $element.find('.content')
                    .slideToggle(options.animationSpeed);
            }
        });
    };
});`,
      avoidPatterns: [
        { pattern: 'ES modules (import/export)', reason: 'Porto uses RequireJS like Luma' },
      ],
      explanation: 'Porto uses the same RequireJS module system as Luma. Place custom JS in your child theme web/js/ directory. Use requirejs-config.js in your child theme for module mappings.',
    },
  ],
  bestPractices: [
    'Always use a Porto child theme (Smartwave/porto_child) — never modify core Porto',
    'Always use declare(strict_types=1) at the top of phtml files',
    'Override LESS variables in child theme _extend.less, not in core files',
    'Use Porto LESS variables (@theme__color__*, @theme__font__*) for admin-configurable values',
    'Follow Luma/RequireJS conventions for all JavaScript',
    'Use Porto layout handles for Porto-specific page sections',
    'Test with multiple Porto admin configurations (home layouts, header styles)',
    'Use $escaper for all output escaping (same as base Magento)',
    'Place template overrides in child theme: app/design/frontend/Smartwave/porto_child/Vendor_Module/',
    'Use Porto CSS utility classes (porto-grid, porto-card) where available',
    'Keep compatibility with Porto admin settings — avoid hardcoding values that admins should control',
    'Use Magento UI Library mixins (.lib-css, .lib-font-size) for LESS',
  ],
};
