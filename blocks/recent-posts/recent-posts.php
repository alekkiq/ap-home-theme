<?php

add_filter('acf/block_context/recent-posts', function($context, $attributes, $is_preview, $post_id) {
    $count = $context['fields']['post_count'] ?? 5;

    $args = [
        'post_type' => 'post',
        'posts_per_page' => $count,
        'post_status' => 'publish',
    ];

    if (function_exists('pll_current_language')) {
        $args['lang'] = pll_current_language();
    }

    $context['shown_posts'] = Timber::get_posts($args);

    return $context;
}, 10, 4);