<?php
/**
 * Helper functions to render the correct Twig template
 * in accordance to the Wordpress template hierarchy.
 *
 * @link https://developer.wordpress.org/themes/basics/template-hierarchy/
 *
 * @package AP_Theme
 * @since 1.0.0
 */

function get_correct_template($type, $args = []) {
    $templates = [];

    switch ($type) {
        case 'front_page':
            $templates[] = 'front-page.twig';
            $templates[] = 'home.twig';
            break;

        case 'home':
            $templates[] = 'home.twig';
            break;

        case 'single':
            $post_type = get_post_type();
            $slug = get_post_field('post_name', get_post());

            $templates[] = "single-{$post_type}-{$slug}.twig";
            $templates[] = "single-{$post_type}.twig";
            $templates[] = "single.twig";
            $templates[] = "singular.twig";
            break;

        case 'page':
            $page = get_post();
            $templates[] = "page-{$page->post_name}.twig";
            $templates[] = "page-{$page->ID}.twig";
            $templates[] = "page.twig";
            $templates[] = "singular.twig";
            break;

        case 'category':
            $category = get_queried_object();
            $templates[] = "category-{$category->slug}.twig";
            $templates[] = "category-{$category->term_id}.twig";
            $templates[] = "category.twig";
            break;

        case 'tag':
            $tag = get_queried_object();
            $templates[] = "tag-{$tag->slug}.twig";
            $templates[] = "tag-{$tag->term_id}.twig";
            $templates[] = "tag.twig";
            break;

        case 'taxonomy':
            $term = get_queried_object();
            $templates[] = "taxonomy-{$term->taxonomy}-{$term->slug}.twig";
            $templates[] = "taxonomy-{$term->taxonomy}.twig";
            $templates[] = "taxonomy.twig";
            break;

        case 'archive':
            $post_type = get_post_type();
            if ($post_type) {
                $templates[] = "archive-{$post_type}.twig";
            }
            $templates[] = "archive.twig";
            break;

        case 'author':
            $author = get_queried_object();
            $templates[] = "author-{$author->user_nicename}.twig";
            $templates[] = "author-{$author->ID}.twig";
            $templates[] = "author.twig";
            break;

        case 'search':
            $templates[] = 'search.twig';
            break;

        case 'date':
            $templates[] = 'date.twig';
            break;

        case '404':
            $templates[] = '404.twig';
            break;
    }

    $templates[] = 'index.twig';
    return $templates;
}