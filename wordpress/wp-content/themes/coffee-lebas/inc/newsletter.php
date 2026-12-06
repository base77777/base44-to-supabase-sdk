<?php
/**
 * Newsletter — stores subscribers in an option so the design's form works on a
 * plain WordPress install. Point it at Mailchimp/Brevo later by replacing the
 * handler; the markup and the success state stay the same.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

const CL_NEWSLETTER_OPTION = 'cl_newsletter_subscribers';

/**
 * Subscribe an email address.
 */
function cl_ajax_newsletter() {
	check_ajax_referer( 'cl_nonce', 'nonce' );

	$email = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
	if ( ! $email || ! is_email( $email ) ) {
		wp_send_json_error( array( 'message' => __( 'یک ایمیل معتبر وارد کنید.', 'coffee-lebas' ) ) );
	}

	$subscribers = (array) get_option( CL_NEWSLETTER_OPTION, array() );

	if ( ! in_array( $email, $subscribers, true ) ) {
		$subscribers[] = $email;
		update_option( CL_NEWSLETTER_OPTION, $subscribers, false );
	}

	/**
	 * Fires after a newsletter signup, for a real mailing-list integration.
	 *
	 * @param string $email Subscriber email.
	 */
	do_action( 'cl_newsletter_signup', $email );

	wp_send_json_success(
		array(
			'message' => __( 'عضویت شما ثبت شد. کد تخفیف COFFEE10 برای اولین خرید شما فعال است.', 'coffee-lebas' ),
		)
	);
}
add_action( 'wp_ajax_cl_newsletter', 'cl_ajax_newsletter' );
add_action( 'wp_ajax_nopriv_cl_newsletter', 'cl_ajax_newsletter' );

/**
 * Newsletter form. Two variants exist in the design: footer and section.
 *
 * @param string $variant footer|section.
 */
function cl_newsletter_form( $variant = 'footer' ) {
	$id = 'newsletter-' . $variant;
	?>
	<form class="newsletter newsletter--<?php echo esc_attr( $variant ); ?>" data-newsletter novalidate>
		<label class="visually-hidden" for="<?php echo esc_attr( $id ); ?>"><?php esc_html_e( 'ایمیل شما', 'coffee-lebas' ); ?></label>
		<input id="<?php echo esc_attr( $id ); ?>" type="email" name="email" placeholder="<?php esc_attr_e( 'ایمیل شما', 'coffee-lebas' ); ?>" autocomplete="email" required />
		<button type="submit" aria-label="<?php esc_attr_e( 'عضویت در خبرنامه', 'coffee-lebas' ); ?>">
			<span><?php esc_html_e( 'عضویت', 'coffee-lebas' ); ?></span>
			<?php cl_icon( 'arrow', 16 ); ?>
		</button>
		<p class="newsletter__error" role="alert" hidden><?php esc_html_e( 'یک ایمیل معتبر وارد کنید.', 'coffee-lebas' ); ?></p>
	</form>
	<div class="newsletter newsletter--<?php echo esc_attr( $variant ); ?> is-done" hidden data-newsletter-done role="status">
		<?php cl_icon( 'check', 18 ); ?>
		<p>
			<?php
			printf(
				/* translators: %s: coupon code */
				esc_html__( 'عضویت شما ثبت شد. کد تخفیف %s برای اولین خرید شما فعال است.', 'coffee-lebas' ),
				'<span class="latin">COFFEE10</span>' // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			);
			?>
		</p>
	</div>
	<?php
}
