<?php
/**
 * Customer accounts.
 *
 * The store cannot run without sign-up, so the WooCommerce «ثبت‌نام» form on
 * the My account page is always enabled. The value is filtered rather than
 * written to the database, so a child theme or plugin can still turn it off:
 *
 *     add_filter( 'cl_account_registration_enabled', '__return_false' );
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Force the my-account registration form on.
 *
 * @param mixed $value Value WooCommerce is about to read.
 * @return mixed
 */
function cl_account_registration_option( $value ) {
	if ( ! apply_filters( 'cl_account_registration_enabled', true ) ) {
		return $value;
	}

	return 'yes';
}
add_filter( 'pre_option_woocommerce_enable_myaccount_registration', 'cl_account_registration_option' );
