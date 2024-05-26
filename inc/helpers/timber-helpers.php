<?php
/**
 * Custom functionality for Timber/Twig
 *
 * @package AP_Theme
 * @since 1.0.0
 */

add_action('timber/twig', 'add_custom_twig_function');
function add_custom_twig_function($twig) {
    // Add esc_x translator for translations
    $twig->addFunction(new \Twig\TwigFunction('esc_x', 'esc_x'));
    
    // Add polylang translator for pll string translations
    $twig->addFunction(new \Twig\TwigFunction('pll', 'translate_polylang_string'));
    
    return $twig;
}

/**
 * 
 * Add all the custom functions below this comment!
 * 
 */

function esc_x($text, $context, $domain = 'ap') {
    return esc_html_x($text, $context, $domain);
}

function translate_polylang_string($string = '', $lang = 'fi') {
    //if (! function_exists('pll_e')) return $string;

    return pll_e($string, $lang);
}