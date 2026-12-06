<?php
/**
 * Product card inside WooCommerce loops. Delegates to the shared card renderer
 * so the archive, related products and the home page never drift apart.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

global $product;

if ( ! $product instanceof WC_Product ) {
	$product = wc_get_product( get_the_ID() );
}

if ( ! $product ) {
	return;
}

cl_product_card( $product, array( 'show_category' => true ) );
