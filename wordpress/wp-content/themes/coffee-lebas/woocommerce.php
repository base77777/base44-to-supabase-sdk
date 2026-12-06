<?php
/**
 * WooCommerce dispatcher.
 *
 * WordPress loads this file for WooCommerce endpoints. Keeping the dispatch here
 * means the shop archive and the single product page can never fall back to a
 * generic template.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

get_header();

if ( is_singular( 'product' ) ) {
	get_template_part( 'template-parts/woo/single-product' );
} else {
	get_template_part( 'template-parts/woo/archive-product' );
}

get_footer();
