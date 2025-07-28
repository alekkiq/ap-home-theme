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

add_filter('timber/context', 'ap_timber_global_context');
function ap_timber_global_context($context) {
    $context['is_singular'] = is_singular();
    $context['is_page'] = is_page();
    $context['is_home'] = is_home();
    $context['is_archive'] = is_archive();
    $context['is_front_page'] = is_front_page();

    $context['is_post'] = is_singular(['post', 'project']);

    if (is_singular(['post', 'project'])) {
        // Get primary category on posts
        $primary_category_id = get_post_meta(get_the_ID(), '_yoast_wpseo_primary_category', true);
        $primary_category = null;

        if ($primary_category_id) {
            $primary_category = get_category($primary_category_id);
        }

        $context['primary_category'] = $primary_category;

        // Get author avatar resized
        $context['author_avatar'] = get_avatar_url(get_the_author_meta('ID'), ['size' => 48]);
    }

    return $context;
}

function esc_x($text, $context, $domain = 'ap-theme') {
    return esc_html_x($text, $context, $domain);
}

function translate_polylang_string($string = '', $lang = 'fi') {
    //if (! function_exists('pll_e')) return $string;

    return pll_e($string, $lang);
}