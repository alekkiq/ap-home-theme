<?php
/**
 * Block render callback: Heading
 *
 * @package AP_Theme
 * @since 3.3.0
 */

add_filter( 'render_block_core/heading', 'ap_heading_block', 10, 2 );

/**
 * Modify block output.
 * NOTE: This only changes block strurture in frontend.
 *
 * @param string $block_content The block content about to be appended.
 * @param array  $block The full block, including name and attributes.
 *
 * @link https://developer.wordpress.org/reference/hooks/render_block/
 */

function ap_heading_block( $content, $block ) {
}