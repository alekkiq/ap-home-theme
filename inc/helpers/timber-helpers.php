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

    // Native Wordpress i18n functions
    //$twig->addFunction( new \Twig\TwigFunction( '__', '__' ) );
    //$twig->addFunction( new \Twig\TwigFunction( '_e', '_e' ) );
    //$twig->addFunction( new \Twig\TwigFunction( '_x', '_x' ) );
    
    return $twig;
}

/**
 * 
 * Add all the custom functions below this comment!
 * 
 */

function esc_x($text, $context, $domain = 'ap-theme') {
    return esc_html_x($text, $context, $domain);
}

function translate_polylang_string($string = '', $lang = 'fi') {
    //if (! function_exists('pll_e')) return $string;

    return pll_e($string, $lang);
}