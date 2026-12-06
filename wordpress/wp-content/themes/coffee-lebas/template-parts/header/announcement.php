<?php
/**
 * Announcement bar.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_messages = cl_announcement();
if ( ! $cl_messages ) {
	return;
}
?>
<div class="announcement">
	<div class="announcement__track">
		<?php foreach ( $cl_messages as $cl_index => $cl_message ) : ?>
			<span class="announcement__item">
				<?php echo esc_html( $cl_message ); ?>
				<?php if ( $cl_index < count( $cl_messages ) - 1 ) : ?>
					<span class="announcement__dot" aria-hidden="true">•</span>
				<?php endif; ?>
			</span>
		<?php endforeach; ?>
	</div>
</div>
