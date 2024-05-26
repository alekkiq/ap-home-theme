<?php
/**
 * Register Polylang string translations
 *
 * @package AP_Theme
 */

 add_action("init", "register_pll_strings");

 function strings_to_register() {
    return [
        "Skip to content" => "skip_to_content",
    ];
}
function register_pll_strings() {
   if ( ! function_exists("pll_register_string")) {
       return false;
   }

   // Create the strings here
   $strings = strings_to_register();

   foreach ( $strings as $key => $value ) {
       pll_register_string( $key, $value );
   }
}
