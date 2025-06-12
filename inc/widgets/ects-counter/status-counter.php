<?php
/**
 * Widget: Status Counter
 *
 * Displays manual status counter
 *
 * @since 1.0.0
 */

add_action('widgets_init', function () {
    register_widget('Status_Counter_Widget');
});
class Status_Counter_Widget extends WP_Widget {
    public function __construct() {
        parent::__construct(
            'status_counter_widget',
            __('Status Counter', 'ap-theme'),
            ['description' => __('Displays manually set status counter.', 'ap-theme')]
        );
    }

    public function update($new_instance, $old_instance) {
        return [
            'title'         => sanitize_text_field($new_instance['title']),
            'current'       => intval($new_instance['current']),
            'max'           => intval($new_instance['max']),
            'label'         => sanitize_text_field($new_instance['label']),
            'last_updated'  => time()
        ];
    }

    public function widget($args, $instance) {
        echo $args['before_widget'];

        $title       = !empty($instance['title']) ? $instance['title'] : null;
        $current     = !empty($instance['current']) ? intval($instance['current']) : 0;
        $max         = !empty($instance['max']) ? intval($instance['max']) : 100;
        $label       = !empty($instance['label']) ? esc_html($instance['label']) : 'Items';
        $last_updated= !empty($instance['last_updated']) ? intval($instance['last_updated']) : null;

        echo '<div class="progress-counter">';
        if (!empty($title)) {
            echo $args['before_title'];
            echo "<h3 class='has-highlight-font-font-family decorated-heading'>$title</h3>";
            echo $args['after_title'];
        }
        echo '<div>';
        echo "<p class='has-xlarge-font-size'><strong>{$current}</strong> / {$max} <small>{$label}</small></p>";
        echo '<p class="font-light text-tiny md:text-sm">* ' . __('Last updated:', 'ap-theme') . ' ' . date_i18n('F Y', $last_updated) . '</p>';
        echo '</div>';
        echo '</div>';

        echo $args['after_widget'];
    }

    public function form($instance) {
        $title   = !empty($instance['title']) ? $instance['title'] : '';
        $current = !empty($instance['current']) ? $instance['current'] : '';
        $max     = !empty($instance['max']) ? $instance['max'] : '';
        $label   = !empty($instance['label']) ? $instance['label'] : '';
        // $last_updated = !empty($instance['last_updated']) ? $instance['last_updated'] : '';
        $show_updated = isset($instance['show_updated']) ? (bool) $instance['show_updated'] : true;
        ?>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('title')); ?>">Title:</label>
            <input class="widefat" id="<?php echo esc_attr($this->get_field_id('title')); ?>"
                   name="<?php echo esc_attr($this->get_field_name('title')); ?>" type="text"
                   value="<?php echo esc_attr($title); ?>">
        </p>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('current')); ?>">Current Count:</label>
            <input class="widefat" id="<?php echo esc_attr($this->get_field_id('current')); ?>"
                   name="<?php echo esc_attr($this->get_field_name('current')); ?>" type="number"
                   value="<?php echo esc_attr($current); ?>">
        </p>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('max')); ?>">Max Value:</label>
            <input class="widefat" id="<?php echo esc_attr($this->get_field_id('max')); ?>"
                   name="<?php echo esc_attr($this->get_field_name('max')); ?>" type="number"
                   value="<?php echo esc_attr($max); ?>">
        </p>
        <p>
            <label for="<?php echo esc_attr($this->get_field_id('label')); ?>">Label (e.g., "ECTS"):</label>
            <input class="widefat" id="<?php echo esc_attr($this->get_field_id('label')); ?>"
                   name="<?php echo esc_attr($this->get_field_name('label')); ?>" type="text"
                   value="<?php echo esc_attr($label); ?>">
        </p>
        <p>
            <input class="checkbox" type="checkbox" <?php checked($show_updated); ?>
                   id="<?php echo esc_attr($this->get_field_id('show_updated')); ?>"
                   name="<?php echo esc_attr($this->get_field_name('show_updated')); ?>" />
            <label for="<?php echo esc_attr($this->get_field_id('show_updated')); ?>">Show "Last updated"</label>
        </p>
        <?php
    }
}