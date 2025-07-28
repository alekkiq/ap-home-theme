<?php

/**
 * AP Theme functions and definitions.
 *
 * Include PHP files, nothing else.
 *
 * All the functions, hooks and setup should be in their own files organized under /inc/ folder.
 * The names of the file should describe the functionality.
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package AP_Theme
 */

/**
 * Vendor autoloads
 */
require_once __DIR__ . '/vendor/autoload.php';

/**
 * Configuration
 */
require_once 'inc/_conf/timber.php';            // Initialize Timber
require_once 'inc/_conf/cache-busting.php';     // Purge assets cache in register-assets.php.
require_once 'inc/_conf/setup-theme.php';
require_once 'inc/_conf/setup-editor.php';
require_once 'inc/_conf/register-pll-strings.php';
require_once 'inc/_conf/register-assets.php';
require_once 'inc/_conf/register-menus.php';
require_once 'inc/_conf/register-sidebars.php';
require_once 'inc/_conf/register-acf-blocks.php';
require_once 'inc/_conf/register-acf-options-pages.php';
require_once 'inc/_conf/setup-search.php';
# require_once 'inc/_conf/register-block-patterns.php';
# require_once 'inc/_conf/register-block-templates.php';

/**
 * Classes
 */
// require_once 'inc/class/class-disclosure-nav-menu.php';
// require_once 'inc/class/class-svg-icons.php';

/**
 * Helpers
 */
require_once 'inc/helpers/wp-cleanup.php'; // Remove unneeded WordPress default functionality.
require_once 'inc/helpers/svg-icons.php';
require_once 'inc/helpers/featured-images.php';
require_once 'inc/helpers/override-core-styles.php';
require_once 'inc/helpers/theme-hooks.php';
require_once 'inc/helpers/helper-functions.php';
require_once 'inc/helpers/timber-helpers.php';
require_once 'inc/helpers/render-template.php';

/**
 * Block renders
 */
# require_once 'inc/render-block/post-template.php';
require_once 'inc/render-block/image.php';
require_once 'inc/render-block/paragraph.php';

/**
 * Widgets
 */
require_once 'inc/widgets/spotify-widget/spotify-widget.php';
require_once 'inc/widgets/ects-counter/status-counter.php';