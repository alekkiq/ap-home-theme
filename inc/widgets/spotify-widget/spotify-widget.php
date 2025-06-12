<?php
/**
 * Widget: Spotify Widget
 *
 * Fetches stuff from Spotify's API, and displays it.
 * Like playlists, tracks, artists etc.
 *
 * @since 1.0.0
 */

require_once 'spotify-api.php';

add_action('widgets_init', function () {
	register_widget('Spotify_Widget');
});

class Spotify_Widget extends WP_Widget {
	public function __construct() {
		parent::__construct(
			'spotify_widget',
			__('Spotify Listening', 'ap-theme'),
			['description' => __('Displays your frequently listened music', 'ap-theme')]
		);
	}

	public function widget($args, $instance) {
		echo $args['before_widget'];

		// Context variables to template
		$context = [
			'embed_url' => '/',
		];

		Timber::render('widgets/spotify-widget.twig', $context);

		echo $args['after_widget'];
	}

	public function update($new_instance, $old_instance) {
		return $new_instance;
	}
}
