<?php
/**
 * Register all ACF blocks created in /acf-blocks/ directory.
 * 
 * @since 1.0.0
 */

 function register_acf_blocks() {
    $path = get_template_directory() . '/acf-blocks/';
    $blocks = scandir($path);

    // Early return if the directory is empty
    #if ( empty($blocks) ) return;

    if (function_exists('acf_register_block')) die('homo');

    foreach ( $blocks as $block ) {
        // We need acf pro - Fuck.
    }
 }

 add_action('init', 'register_acf_blocks');