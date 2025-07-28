<?php
/**
 * Block render callback: Paragraph
 *
 * @package AP_Theme
 * @since 3.3.0
 */

add_filter('render_block', 'ap_paragraph_block', 10, 2);

/**
 * Modify block output.
 * NOTE: This only changes block strurture in frontend.
 * Support for WP 6.0 where wrapper div was removed from image block.
 *
 * @param string $block_content The block content about to be appended.
 * @param array  $block The full block, including name and attributes.
 *
 * @link https://developer.wordpress.org/reference/hooks/render_block/
 */
function ap_paragraph_block($block_content, $block) {
    if ($block['blockName'] == 'core/paragraph') {
        $block_content = str_replace('class="', 'class="wp-block-paragraph ', $block_content);
    }

    return $block_content;
}