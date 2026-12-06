<?php
/**
 * Asset loading. Styles are split by concern and printed in the same order as
 * the approved design so the cascade is preserved; no build step is required.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Front-end styles and scripts.
 */
function cl_enqueue_assets() {
	$v = CL_VERSION;

	wp_enqueue_style( 'cl-fonts', CL_URI . '/assets/css/00-fonts.css', array(), $v );

	$styles = array(
		'cl-tokens'   => '01-tokens.css',
		'cl-base'     => '02-base.css',
		'cl-layout'   => '03-layout.css',
		'cl-home'     => '04-home.css',
		'cl-shop'     => '05-shop.css',
		'cl-cart'     => '06-cart.css',
		'cl-content'  => '07-content.css',
		'cl-woo'      => '08-wordpress.css',
		'cl-banners'  => '09-banners.css',
	);

	$deps = array( 'cl-fonts' );
	foreach ( $styles as $handle => $file ) {
		wp_enqueue_style( $handle, CL_URI . '/assets/css/' . $file, $deps, $v );
		$deps = array( $handle );
	}

	wp_enqueue_script(
		'cl-site',
		CL_URI . '/assets/js/site.js',
		array(),
		$v,
		array(
			'strategy'  => 'defer',
			'in_footer' => true,
		)
	);

	$data = array(
		'ajaxUrl'      => admin_url( 'admin-ajax.php' ),
		'nonce'        => wp_create_nonce( 'cl_nonce' ),
		'homeUrl'      => home_url( '/' ),
		'shopUrl'      => cl_shop_url(),
		'cartUrl'      => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/' ),
		'wishlistUrl'  => cl_wishlist_url(),
		'freeShipping' => (float) cl_free_shipping_threshold(),
		'couponGateways' => function_exists( 'cl_coupon_allowed_gateways' ) ? cl_coupon_allowed_gateways() : array( 'cod' ),
		'isRtl'        => is_rtl(),
		'i18n'         => array(
			'loading'   => __( 'در حال افزودن…', 'coffee-lebas' ),
			'added'     => __( 'به سبد خرید اضافه شد', 'coffee-lebas' ),
			'error'     => __( 'مشکلی پیش آمد؛ دوباره تلاش کنید.', 'coffee-lebas' ),
			'emptyCart' => __( 'سبد خرید شما خالی است', 'coffee-lebas' ),
			'close'     => __( 'بستن', 'coffee-lebas' ),
		),
	);
	wp_localize_script( 'cl-site', 'CL', $data );

	if ( is_front_page() ) {
		wp_enqueue_script(
			'cl-hero',
			CL_URI . '/assets/js/hero-scrub.js',
			array( 'cl-site' ),
			$v,
			array(
				'strategy'  => 'defer',
				'in_footer' => true,
			)
		);

		wp_enqueue_script(
			'cl-banner-slider',
			CL_URI . '/assets/js/banner-slider.js',
			array( 'cl-site' ),
			$v,
			array(
				'strategy'  => 'defer',
				'in_footer' => true,
			)
		);
	}

	if ( function_exists( 'is_checkout' ) && is_checkout() ) {
		wp_enqueue_script(
			'cl-checkout-coupon',
			CL_URI . '/assets/js/checkout-coupon.js',
			array( 'cl-site' ),
			$v,
			array(
				'strategy'  => 'defer',
				'in_footer' => true,
			)
		);
	}

	if ( function_exists( 'is_product' ) && is_product() ) {
		wp_enqueue_script(
			'cl-product',
			CL_URI . '/assets/js/product.js',
			array( 'cl-site' ),
			$v,
			array(
				'strategy'  => 'defer',
				'in_footer' => true,
			)
		);
	}
}
add_action( 'wp_enqueue_scripts', 'cl_enqueue_assets', 20 );

/**
 * Preload the hero poster and the Arabic font subset: they are above the fold on
 * the front page and preloading removes a visible flash on first paint.
 */
function cl_resource_hints() {
	if ( ! is_front_page() ) {
		return;
	}

	printf(
		'<link rel="preload" href="%s" as="image" fetchpriority="high" />' . "\n",
		esc_url( CL_URI . '/assets/videos/hero-poster.jpg' )
	);
}
add_action( 'wp_head', 'cl_resource_hints', 2 );

/**
 * The hero film is the one asset that should not be lazy-loaded; everything
 * else keeps WordPress' native lazy loading.
 */
function cl_skip_lazy_for_hero( $value, $image ) {
	if ( is_front_page() && ! empty( $image ) && false !== strpos( (string) $image, 'hero-poster' ) ) {
		return false;
	}

	return $value;
}
add_filter( 'wp_lazy_loading_enabled', 'cl_skip_lazy_for_hero', 10, 2 );
