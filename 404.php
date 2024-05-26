<?php
/**
 * 404 file for theme.
 *
 * @link https://developer.wordpress.org/themes/functionality/404-pages/
 *
 * @package AP_Theme
 * @since 2.0.0
 */

 $context = Timber::context();
 Timber::render("404.twig", $context);