<?php
/**
 * Register all ACF blocks created in /blocks/ directory.
 *
 * @since 1.0.0
 */

add_filter('block_categories_all', function ($categories) {
	return array_merge(
		$categories,
		[
			[
				'slug'  => 'ap-theme',
				'title' => __('AP Theme - Blocks', ''),
			],
		]
	);
});

add_action('init', 'register_acf_blocks');
function register_acf_blocks() {
    foreach ($blocks = new DirectoryIterator( get_template_directory() . '/blocks' ) as $item) {
        if ($item->isDir() && !$item->isDot()
            && file_exists($item->getPathname() . '/block.json')
        ) {
            register_block_type($item -> getPathname());
        }
    }
}

/**
 * Render callback to prepare and display a registered block using Timber.
 *
 * @param    array    $attributes The block attributes.
 * @param    string   $content The block content.
 * @param    bool     $is_preview Whether or not the block is being rendered for editing preview.
 * @param    int      $post_id The current post being edited or viewed.
 * @param    WP_Block $wp_block The block instance (since WP 5.5).
 */
function acf_block_render_callback($attributes, $content = '', $is_preview = false, $post_id = 0, $wp_block = null) {
    // Create the slug of the block using the name property in the block.json.
    $slug = str_replace( 'acf/', '', $attributes['name'] );

    $context = Timber::context();
    $context['attributes'] = $attributes;
    $context['fields'] = get_fields();
    $context['is_preview'] = $is_preview;

    /**
     * Allow block-specific logic to manipulate context.
     * Add a filter like: acf/block_context/{block-slug}
     */
    $context = apply_filters("acf/block_context/{$slug}", $context, $attributes, $is_preview, $post_id);

    // Render the block.
    Timber::render(
        'blocks/' . $slug . '/' . $slug . '.twig',
        $context
    );
}

/*
 * Helper for loading all "Logic" files for ACF blocks.
 */
add_action('init', 'register_acf_logic_files');
function register_acf_logic_files() {
	$block_dirs = glob(get_template_directory() . '/blocks/*', GLOB_ONLYDIR);

	foreach ($block_dirs as $dir) {
		$logic_file = $dir . '/' . basename($dir) . '.php';

		if (file_exists($logic_file)) {
			require_once $logic_file;
		}
	}
}