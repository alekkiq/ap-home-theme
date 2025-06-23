<?php

// Fetch post types to select field choices.
add_filter('acf/load_field/name=post_type_select', function ($field) {
    $choices = [];
    $post_types = get_post_types(['public' => true], 'names');

    foreach ($post_types as $slug => $pt) {
        $choices[$slug] = ucfirst($pt);
    }

    $field['choices'] = $choices;

    return $field;
});

add_filter('acf/block_context/post-carousel', function($context, $attributes, $is_preview, $post_id) {
    $post_type = $context['fields']['post_type_select'] ?? 'post';
    $count = $context['fields']['post_count'] ?? 5;

    $args = [
        'post_type' => $post_type,
        'posts_per_page' => $count,
        'post_status' => 'publish',
    ];

    if (function_exists('pll_current_language')) {
        $args['lang'] = pll_current_language();
    }

    $context['shown_posts'] = Timber::get_posts($args);

    return $context;
}, 10, 4);