<?php
/**
 * Coupon rules: a discount code is only valid when the shopper pays cash.
 *
 * WooCommerce applies coupons in the cart, before a gateway is chosen, so the
 * rule is enforced at checkout: when the selected gateway is not one of the
 * cash gateways the applied coupons are removed and the shopper is told why.
 *
 * Default allowed gateway is «پرداخت در محل» (cod). A store with a different
 * cash gateway can change the list:
 *
 *     add_filter( 'cl_coupon_allowed_gateways', fn() => array( 'cod', 'cheque' ) );
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Gateway ids that may be combined with a coupon.
 *
 * @return string[]
 */
function cl_coupon_allowed_gateways() {
	return (array) apply_filters( 'cl_coupon_allowed_gateways', array( 'cod' ) );
}

/**
 * Remove every coupon from the cart.
 *
 * @return bool Whether anything was removed.
 */
function cl_remove_applied_coupons() {
	if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
		return false;
	}

	$coupons = WC()->cart->get_applied_coupons();

	if ( ! $coupons ) {
		return false;
	}

	foreach ( $coupons as $code ) {
		WC()->cart->remove_coupon( $code );
	}

	return true;
}

/**
 * Reject the coupon when the order is paid in instalments.
 */
function cl_validate_coupons_for_gateway() {
	$gateway = isset( $_POST['payment_method'] ) ? sanitize_key( wp_unslash( $_POST['payment_method'] ) ) : '';

	if ( in_array( $gateway, cl_coupon_allowed_gateways(), true ) ) {
		return;
	}

	if ( cl_remove_applied_coupons() ) {
		wc_add_notice(
			__( 'کد تخفیف فقط برای پرداخت نقدی قابل استفاده است؛ کد از سفارش حذف شد.', 'coffee-lebas' ),
			'error'
		);
	}
}
add_action( 'woocommerce_checkout_process', 'cl_validate_coupons_for_gateway' );
