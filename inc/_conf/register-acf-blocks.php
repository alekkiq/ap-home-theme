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
	$blocks_dir = get_template_directory() . '/blocks/';

	foreach (glob($blocks_dir . '*', GLOB_ONLYDIR) as $block_path) {
		if (file_exists($block_path . '/block.json')) {
		 	register_block_type($block_path);
		}
	}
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
