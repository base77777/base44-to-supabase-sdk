<?php
/**
 * WooCommerce integration: shop query, filters, cart fragments, product hooks.
 *
 * The theme keeps WooCommerce's own add-to-cart, variation and cart machinery
 * (so stock, prices and taxes stay correct) and only replaces the markup and the
 * query refinements the design needs.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Grid density and page size.
 */
add_filter( 'loop_shop_columns', 'cl_loop_columns' );
function cl_loop_columns() {
	return 4;
}

add_filter( 'loop_shop_per_page', 'cl_loop_per_page', 20 );
function cl_loop_per_page() {
	return 12;
}

// The theme renders its own wrappers, sidebar and product cards.
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );
remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_result_count', 20 );
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_catalog_ordering', 30 );

/**
 * Extra query refinements: attribute filters, price range, sale/featured and the
 * custom sort keys used by the toolbar.
 *
 * @param WP_Query $query Query.
 */
function cl_refine_shop_query( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}

	$is_product_query = $query->is_post_type_archive( 'product' )
		|| $query->is_tax( get_object_taxonomies( 'product' ) );

	if ( ! $is_product_query ) {
		return;
	}

	$tax_query  = (array) $query->get( 'tax_query' );
	$meta_query = (array) $query->get( 'meta_query' );

	// Category / colour / size filters (AND between attributes, OR inside one).
	foreach ( array( 'product_cat', 'pa_color', 'pa_size' ) as $taxonomy ) {
		$slugs = cl_filter_list( $taxonomy );
		if ( $slugs ) {
			$tax_query[] = array(
				'taxonomy' => $taxonomy,
				'field'    => 'slug',
				'terms'    => $slugs,
				'operator' => 'IN',
			);
		}
	}

	// Price range.
	$min = isset( $_GET['min_price'] ) ? (float) wp_unslash( $_GET['min_price'] ) : 0; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$max = isset( $_GET['max_price'] ) ? (float) wp_unslash( $_GET['max_price'] ) : 0; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	if ( $min > 0 ) {
		$meta_query[] = array(
			'key'     => '_price',
			'value'   => $min,
			'compare' => '>=',
			'type'    => 'NUMERIC',
		);
	}

	if ( $max > 0 ) {
		$meta_query[] = array(
			'key'     => '_price',
			'value'   => $max,
			'compare' => '<=',
			'type'    => 'NUMERIC',
		);
	}

	// On sale.
	if ( ! empty( $_GET['on_sale'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$on_sale = wc_get_product_ids_on_sale();
		$ids     = (array) $query->get( 'post__in' );
		$ids     = $ids ? array_intersect( $ids, $on_sale ) : $on_sale;
		$query->set( 'post__in', $ids ? $ids : array( 0 ) );
	}

	$orderby = cl_current_sort();

	if ( 'featured' === $orderby ) {
		$tax_query[] = array(
			'taxonomy' => 'product_visibility',
			'field'    => 'name',
			'terms'    => 'featured',
		);
	}

	$query->set( 'tax_query', $tax_query );
	$query->set( 'meta_query', $meta_query );

	switch ( $orderby ) {
		case 'price':
			$query->set( 'meta_key', '_price' );
			$query->set( 'orderby', 'meta_value_num' );
			$query->set( 'order', 'ASC' );
			break;
		case 'price-desc':
			$query->set( 'meta_key', '_price' );
			$query->set( 'orderby', 'meta_value_num' );
			$query->set( 'order', 'DESC' );
			break;
		case 'popularity':
			$query->set( 'meta_key', 'total_sales' );
			$query->set( 'orderby', 'meta_value_num' );
			$query->set( 'order', 'DESC' );
			break;
		case 'discount':
			$query->set( 'cl_order_discount', 1 );
			break;
		case 'date':
		default:
			$query->set( 'orderby', 'date' );
			$query->set( 'order', 'DESC' );
			break;
	}
}
add_action( 'pre_get_posts', 'cl_refine_shop_query', 20 );

/**
 * Order by the absolute discount amount when «بیشترین تخفیف» is selected.
 *
 * @param array    $clauses Query clauses.
 * @param WP_Query $query   Query.
 * @return array
 */
function cl_order_by_discount( $clauses, $query ) {
	if ( ! $query->get( 'cl_order_discount' ) ) {
		return $clauses;
	}

	global $wpdb;

	$clauses['orderby'] = "( SELECT CAST( reg.meta_value AS DECIMAL( 18, 2 ) )
	                           FROM {$wpdb->postmeta} reg
	                          WHERE reg.post_id = {$wpdb->posts}.ID
	                            AND reg.meta_key = '_regular_price'
	                          LIMIT 1 )
	                     - ( SELECT CAST( prc.meta_value AS DECIMAL( 18, 2 ) )
	                           FROM {$wpdb->postmeta} prc
	                          WHERE prc.post_id = {$wpdb->posts}.ID
	                            AND prc.meta_key = '_price'
	                          LIMIT 1 ) DESC, {$wpdb->posts}.post_date DESC";

	return $clauses;
}
add_filter( 'posts_clauses', 'cl_order_by_discount', 20, 2 );

/**
 * Products for the home page sections. Returns an empty array without WooCommerce.
 *
 * @param array $args wc_get_products arguments.
 * @return array
 */
function cl_products( $args = array() ) {
	if ( ! function_exists( 'wc_get_products' ) ) {
		return array();
	}

	$args = wp_parse_args(
		$args,
		array(
			'status'  => 'publish',
			'limit'   => 4,
			'orderby' => 'date',
			'order'   => 'DESC',
		)
	);

	return wc_get_products( $args );
}

/**
 * Render a product grid from a list of products.
 *
 * @param array $products WC_Product list.
 * @param array $args     Passed to cl_product_card().
 */
function cl_product_grid( $products, $args = array() ) {
	if ( ! $products ) {
		return;
	}

	echo '<div class="product-grid">';
	foreach ( $products as $product ) {
		cl_product_card( $product, $args );
	}
	echo '</div>';
}

/**
 * Cart drawer inner markup, also used as an AJAX fragment.
 *
 * @return string
 */
function cl_cart_drawer_html() {
	ob_start();
	get_template_part( 'template-parts/cart/drawer' );
	return (string) ob_get_clean();
}

/**
 * Keep the header count and the drawer in sync after any cart change.
 *
 * @param array $fragments Fragments.
 * @return array
 */
function cl_cart_fragments( $fragments ) {
	$count = cl_cart_count();

	$fragments['.js-cart-count'] = sprintf(
		'<span class="js-cart-count icon-btn__count"%s>%s</span>',
		$count ? '' : ' hidden',
		cl_qty( $count )
	);
	$fragments['.cart-drawer__panel'] = cl_cart_drawer_html();

	return $fragments;
}
add_filter( 'woocommerce_add_to_cart_fragments', 'cl_cart_fragments' );

/**
 * Sale badge text used by WooCommerce templates that print their own flash.
 */
add_filter( 'woocommerce_sale_flash', 'cl_sale_flash', 10, 3 );
function cl_sale_flash( $html, $post, $product ) {
	$discount = cl_discount_percent( $product );
	if ( ! $discount ) {
		return '';
	}

	return sprintf(
		'<span class="onsale product-card__badge">%s</span>',
		esc_html( cl_fa_digits( $discount ) . '٪' )
	);
}

/**
 * Keep WooCommerce's «related products» grid to four items and three columns.
 */
add_filter( 'woocommerce_output_related_products_args', 'cl_related_args' );
function cl_related_args( $args ) {
	$args['posts_per_page'] = 4;
	$args['columns']        = 4;

	return $args;
}

/**
 * Product tabs are replaced by the design's accordions; drop the default tabs.
 */
add_filter( 'woocommerce_product_tabs', '__return_empty_array' );

/**
 * WooCommerce 8.3+ creates the cart and checkout pages from blocks, but this
 * theme's cart and checkout design is built on the classic templates (the
 * `.shop_table`, `.cart_totals` and `.wc-proceed-to-checkout` markup). Swap the
 * block for the matching shortcode so the design — and the theme's typography —
 * applies to those two pages as well.
 *
 * @param string $content Page content.
 * @return string
 */
function cl_classic_store_page_content( $content ) {
	if ( is_admin() || ! is_main_query() || ! in_the_loop() ) {
		return $content;
	}

	if ( is_cart() && has_block( 'woocommerce/cart', $content ) ) {
		// Return the shortcode unexpanded: do_shortcode runs after wpautop on
		// the_content, so the generated markup is not wrapped in stray <p>/<br>.
		return '[woocommerce_cart]';
	}

	if ( is_checkout() && has_block( 'woocommerce/checkout', $content ) ) {
		return '[woocommerce_checkout]';
	}

	return $content;
}
add_filter( 'the_content', 'cl_classic_store_page_content', 5 );

/**
 * Attribute label used by the PDP accordions («پارچه», «شرایط نگهداری»).
 *
 * @param WC_Product $product Product.
 * @param string     $slug    Attribute slug without the pa_ prefix.
 * @return string
 */
function cl_product_attribute( $product, $slug ) {
	if ( ! $product ) {
		return '';
	}

	$value = $product->get_attribute( 'pa_' . $slug );
	if ( $value ) {
		return $value;
	}

	return (string) $product->get_attribute( $slug );
}
