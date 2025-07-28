<?php

/**
 * The singular post template file.
 *
 * @link https://developer.wordpress.org/themes/basics/template-hierarchy/
 *
 * @package AP_Theme
 * @since 1.0.0
 */

$context = Timber::context();
$context['post'] = Timber::get_post();

$post_type = $context['post']->post_type;

Timber::render([
    "single-{$post_type}.twig",
    "single.twig",
    "index.twig",
], $context);