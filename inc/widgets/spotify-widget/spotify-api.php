<?php
/**
 * Class for handling Spotify Widget's API calls.
 *
 * @since 1.0.0
 */

class Spotify_API {
	private $client_id;
	private $client_secret;
	private $refresh_token;
	public $api_url;

	public function __construct() {
		$this->client_id 		= defined('SPOTIFY_CLIENT_ID') ? SPOTIFY_CLIENT_ID : null;
		$this->client_secret 	= defined('SPOTIFY_CLIENT_SECRET') ? SPOTIFY_CLIENT_SECRET : null;
		$this->refresh_token 	= defined('SPOTIFY_API_R_TOKEN') ? SPOTIFY_API_R_TOKEN : null;
		$this->api_url 			= defined('SPOTIFY_API_URL') ? SPOTIFY_API_URL : null;

		// var_dump([
		// 	'client_id' 	=> $this->client_id,
		// 	'client_secret' => $this->client_secret,
		// 	'refresh_token' => $this->refresh_token,
		// 	'api_url' 		=> $this->api_url
		// ]);
		// delete_transient('spotify-access-token');
	}

	public function get_playlist($playlist_id) {
		$access_token = $this->refresh_access_token();
		$url = $this->api_url . '/playlists/' . $playlist_id;
		$response = wp_remote_get($url, [
			'headers' => [
				'Authorization' => 'Bearer ' . $access_token,
			]
		]);

		return json_decode(wp_remote_retrieve_body($response), true);
	}

	public function get_currently_playing() {
		$access_token = $this->refresh_access_token();
		$url = $this->api_url . '/me/player/currently-playing';
		$response = wp_remote_get($url, [
			'headers' => [
				'Authorization' => 'Bearer ' . $access_token,
			]
		]);

		return json_decode(wp_remote_retrieve_body($response), true);
	}

	private function refresh_access_token() {
		// Check for cached tokens
		$cached_token = get_transient('spotify-access-token');

		if ($cached_token) return $cached_token;

		$response = wp_remote_post('https://accounts.spotify.com/api/token', [
			'body' => [
				'grant_type' 	=> 'refresh_token',
				'refresh_token' => $this->refresh_token,
				'client_id' 	=> $this->client_id,
				'client_secret' => $this->client_secret,
			]
		]);

		if (is_wp_error($response)) return null;

		$body = json_decode(wp_remote_retrieve_body($response), true);

		if (!isset($body['access_token'])) return null;

		$access_token = $body['access_token'];

		// Store in transient for 1 hour (Spotify tokens expire in ~3600s)
		set_transient('spotify-access-token', $access_token, 3600);

		return $access_token;
	}
}

# Simple API test:
# $spotify = new Spotify_API();
# $data = $spotify->get_currently_playing();
# echo '<div style="margin-block: 300px;">';
# var_dump($data);
# echo '</div>';
