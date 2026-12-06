<?php
/**
 * Wishlist — deliberately dependency-free.
 *
 * The approved design has a heart on every product card. Rather than requiring a
 * third-party plugin, the theme keeps the list in a first-party cookie and
 * exposes it through a page template. Swap it for a plugin later by removing
 * this file and its `require_once` in functions.php.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

const CL_WISHLIST_COOKIE = 'cl_wishlist';

/**
 * Wishlisted product IDs from the cookie.
 *
 * @return int[]
 */
function cl_get_wishlist() {
	if ( empty( $_COOKIE[ CL_WISHLIST_COOKIE ] ) ) {
		return array();
	}

	$raw = sanitize_text_field( wp_unslash( $_COOKIE[ CL_WISHLIST_COOKIE ] ) );
	$ids = array_filter( array_map( 'absint', explode( ',', $raw ) ) );

	return array_values( array_unique( $ids ) );
}

/**
 * Is a product in the wishlist?
 *
 * @param int $product_id Product ID.
 * @return bool
 */
function cl_is_wishlisted( $product_id ) {
	return in_array( (int) $product_id, cl_get_wishlist(), true );
}

/**
 * Wishlist size, for the header badge.
 *
 * @return int
 */
function cl_wishlist_count() {
	return count( cl_get_wishlist() );
}

/**
 * Toggle a product through AJAX. The cookie itself is written client-side so the
 * response can stay cacheable and header-free.
 */
function cl_ajax_toggle_wishlist() {
	check_ajax_referer( 'cl_nonce', 'nonce' );

	$product_id = isset( $_POST['product_id'] ) ? absint( $_POST['product_id'] ) : 0;
	if ( ! $product_id ) {
		wp_send_json_error( array( 'message' => __( 'محصول نامعتبر است.', 'coffee-lebas' ) ) );
	}

	$ids = cl_get_wishlist();

	if ( in_array( $product_id, $ids, true ) ) {
		$ids = array_values( array_diff( $ids, array( $product_id ) ) );
		$state = false;
	} else {
		$ids[] = $product_id;
		$state = true;
	}

	wp_send_json_success(
		array(
			'active' => $state,
			'ids'    => $ids,
			'count'  => count( $ids ),
		)
	);
}
add_action( 'wp_ajax_cl_toggle_wishlist', 'cl_ajax_toggle_wishlist' );
add_action( 'wp_ajax_nopriv_cl_toggle_wishlist', 'cl_ajax_toggle_wishlist' );

/**
 * Products in the wishlist, in the order they were added.
 *
 * @return array
 */
function cl_wishlist_products() {
	$ids = cl_get_wishlist();
	if ( ! $ids || ! function_exists( 'wc_get_products' ) ) {
		return array();
	}

	$products = wc_get_products(
		array(
			'include' => $ids,
			'limit'   => -1,
			'status'  => 'publish',
		)
	);

	// Preserve the order the customer added them in.
	usort(
		$products,
		function ( $a, $b ) use ( $ids ) {
			return array_search( $a->get_id(), $ids, true ) <=> array_search( $b->get_id(), $ids, true );
		}
	);

	return $products;
}
