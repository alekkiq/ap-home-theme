<?php
/**
 * Register ACF options pages.
 *
 * @since 1.0.0
 */

add_action('init', 'register_acf_options_pages');

function register_acf_options_pages() {
    if (! function_exists('acf_add_options_page')) {
        return;
    }

    $languages = get_lang_slugs();

    $options_pages = [
        // List of possible arguments
        // [
        //     'page_title'  => '',        // (string) Required. The title displayed on the options page.
        //     'menu_title'  => '',        // (string) Required. The title displayed in the WordPress admin menu.
        //     'menu_slug'   => '',        // (string) Required. The URL slug for the page.
        //     'capability'  => 'edit_posts', // (string) The capability required to access the page.
        //     'position'    => false,     // (int|string) Position in the menu (like 25, '6.1', etc.)
        //     'parent_slug' => '',        // (string) The slug of the parent menu (if creating a submenu).
        //     'icon_url'    => false,     // (string) Icon URL for top-level menu. Can be a dashicon class, e.g., 'dashicons-admin-generic'.
        //     'redirect'    => true,      // (bool) Whether to redirect to a child options page.
        //     'post_id'     => 'options', // (string) The post ID to save/load values to/from.
        //     'autoload'    => false,     // (bool) Whether to autoload the option values with WordPress options API.
        //     'update_button' => '',      // (string) Custom label for the update button.
        //     'updated_message' => '',    // (string) Custom message shown after saving.
        // ]
        [
            'page_title' => 'Global Options',
            'menu_title' => 'Global Options',
            'menu_slug'  => 'global-options',
            'capability' => 'edit_posts',
            'redirect'   => true
        ]
    ];

    // Create options pages for each language respectively
    foreach ($languages as $language) {
        $options_pages[] = [
            'page_title' => 'Footer Options - ' . strtoupper($language),
            'menu_title' => 'Footer Options - ' . strtoupper($language),
            'menu_slug' => 'footer-options-' .  $language,
            'capability' => 'edit_posts',
            'parent_slug' => 'global-options',
            'post_id' => 'footer_options_' . $language, // Important for separation of languages.
        ];
    }

    // Register all the pages.
    foreach ( $options_pages as $page ) {
        acf_add_options_page( $page );
    }
}

/**
 * Initialize custom fields: Footer
 */
add_action('acf/init', function() {
    if (! function_exists('acf_add_local_field_group')) {
        return;
    }

    $languages = get_lang_slugs();

    // Register footer options page for each language.
    foreach ($languages as $language) {
        acf_add_local_field_group([
            'key' => 'group_footer_options_' . $language,
            'title' => 'Footer Options',
            'fields' => [
                [
                    'key' => 'primary',
                    'label' => 'Footer Primary Content',
                    'name' => 'primary',
                    'type' => 'group',
                    'layout' => 'block',
                    'wrapper' => [
                        'width' => '40%',
                    ],
                    'sub_fields' => [
                        [
                            'key' => 'image',
                            'label' => 'Footer Image',
                            'name' => 'image',
                            'type' => 'image',
                            'return_format' => 'array',
                            'preview_size' => 'medium',
                        ],
                        [
                            'key' => 'text',
                            'label' => 'Footer Text',
                            'name' => 'text',
                            'type' => 'text',
                        ],
                        [
                            'key' => 'show_back_btn',
                            'label' => 'Show Back Button',
                            'name' => 'show_back_btn',
                            'type' => 'true_false',
                            'default_value' => 'true',
                            'ui' => 1
                        ]
                    ]
                ],
                [
                    'key' => 'secondary',
                    'label' => 'Footer Secondary Content',
                    'name' => 'secondary',
                    'type' => 'group',
                    'layout' => 'block',
                    'wrapper' => [
                        'width' => '60%',
                    ],
                    'sub_fields' => [
                        [
                            'key' => 'menu',
                            'label' => 'Footer Menu',
                            'name' => 'menu',
                            'type' => 'group',
                            'layout' => 'block',
                            'wrapper' => [
                                'width' => '50%',
                            ],
                            'sub_fields' => [
                                [
                                    'key' => 'menu_heading',
                                    'label' => 'Menu Heading',
                                    'name' => 'menu_heading',
                                    'type' => 'text',
                                ],
                                [
                                    'key' => 'show_main_menu',
                                    'label' => 'Show Main Menu',
                                    'name' => 'show_main_menu',
                                    'type' => 'true_false',
                                    'default_value' => 'true',
                                    'ui' => 1
                                ]
                            ]
                        ],
                        [
                            'key' => 'widget',
                            'label' => 'Footer Widget',
                            'name' => 'widget',
                            'type' => 'group',
                            'layout' => 'block',
                            'wrapper' => [
                                'width' => '50%',
                            ],
                            'sub_fields' => [
                                [
                                    'key' => 'widget_title',
                                    'label' => 'Widget Title',
                                    'name' => 'widget_title',
                                    'type' => 'text',
                                ],
                                [
                                    'key' => 'show_widget',
                                    'label' => 'Show Footer Widget',
                                    'name' => 'show_widget',
                                    'type' => 'true_false',
                                    'ui' => 1,
                                    'instructions' => 'Whether or not to display the widget located in footer. The footer widget can be found / set in Appearance > Widgets > Footer',
                                ],
                            ]
                        ]
                    ]
                ],
                [
                    'key' => 'foot',
                    'label' => 'Footer Bottom',
                    'name' => 'foot',
                    'type' => 'group',
                    'layout' => 'block',
                    'wrapper' => [
                        'width' => '100%',
                    ],
                    'sub_fields' => [
                        [
                            'key' => 'copyright',
                            'label' => 'Footer Copyright',
                            'name' => 'copyright',
                            'type' => 'text',
                            'instructions' => 'The copyright icon is added automatically.',
                            'wrapper' => [
                                'width' => '33%',
                            ]
                        ],
                        [
                            'key' => 'show_socials',
                            'label' => 'Show Social Links',
                            'name' => 'show_socials',
                            'type' => 'true_false',
                            'default_value' => 'true',
                            'ui' => 1,
                            'wrapper' => [
                                'width' => '33%',
                            ]
                        ],
                        [
                            'key' => 'show_policy_menu',
                            'label' => 'Show Policy Menu',
                            'name' => 'show_policy_menu',
                            'type' => 'true_false',
                            'default_value' => 'true',
                            'ui' => 1,
                            'wrapper' => [
                                'width' => '33%',
                            ]
                        ]
                    ]
                ]
            ],
            'location' => [
                [
                    [
                        'param' => 'options_page',
                        'operator' => '==',
                        'value' => 'footer-options-' . $language,
                    ]
                ]
            ]
        ]);
    }
});


add_filter('acf/load_field/name=footer_menu', function($field) {
    $menus = wp_get_nav_menus();

    $field['choices'] = [];
    foreach ($menus as $menu) {
        $field['choices'][$menu->term_id] = $menu->name;
    }

    return $field;
});


/**
 * Helper for getting language slugs
 */
function get_lang_slugs() {
    if (!function_exists('pll_the_languages')) {
        return ['en', 'fi'];
    }
    return array_keys(pll_the_languages(['raw' => 1, 'echo' => 0]));
}