<?php
/**
 * Theme setup: supports, menus, image sizes, WooCommerce declarations.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register theme supports and navigation locations.
 */
function cl_setup() {
	load_theme_textdomain( 'coffee-lebas', CL_DIR . '/languages' );

	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 60,
			'width'       => 260,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);

	// WooCommerce: the theme draws its own product cards and gallery.
	add_theme_support(
		'woocommerce',
		array(
			'thumbnail_image_width' => 600,
			'single_image_width'    => 1200,
			'product_grid'          => array(
				'default_rows'    => 3,
				'min_rows'        => 1,
				'default_columns' => 4,
				'min_columns'     => 2,
				'max_columns'     => 4,
			),
		)
	);
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );

	register_nav_menus(
		array(
			'primary'     => __( 'منوی اصلی', 'coffee-lebas' ),
			'footer-shop' => __( 'فوتر — فروشگاه', 'coffee-lebas' ),
			'footer-help' => __( 'فوتر — راهنمای خرید', 'coffee-lebas' ),
			'footer-brand' => __( 'فوتر — کافه لباس', 'coffee-lebas' ),
		)
	);

	// Card art is 3:4, editorial art is 4:5 — same ratios as the approved design.
	add_image_size( 'cl-card', 600, 800, true );
	add_image_size( 'cl-card-2x', 1200, 1600, true );
	add_image_size( 'cl-editorial', 1200, 1500, true );
	add_image_size( 'cl-wide', 1800, 1000, true );

	$GLOBALS['content_width'] = 1240;
}
add_action( 'after_setup_theme', 'cl_setup' );

/**
 * Body classes used by the stylesheet (RTL is added by WordPress for fa_IR).
 *
 * @param array $classes Existing classes.
 * @return array
 */
function cl_body_classes( $classes ) {
	$classes[] = 'cl-theme';
	$classes[] = 'rtl';

	if ( is_front_page() ) {
		$classes[] = 'cl-front';
	}

	return $classes;
}
add_filter( 'body_class', 'cl_body_classes' );

/**
 * The storefront copy is Persian, so the document direction must be RTL even
 * when the WordPress locale is still en_US. A non-RTL locale keeps its `lang`
 * and only gains the direction. Remove this filter to build a bilingual theme.
 *
 * @param string $output language_attributes() output.
 * @return string
 */
function cl_language_attributes( $output ) {
	if ( is_rtl() ) {
		return $output;
	}

	return trim( $output ) . ' dir="rtl"';
}
add_filter( 'language_attributes', 'cl_language_attributes' );

/**
 * Persian storefronts almost always run with a static front page. Keep the
 * reading settings sane on activation without forcing anything on the admin.
 */
function cl_maybe_set_front_page() {
	if ( get_option( 'cl_front_page_ready' ) ) {
		return;
	}

	update_option( 'cl_front_page_ready', 1 );
}
add_action( 'after_switch_theme', 'cl_maybe_set_front_page' );

/**
 * Document title separator that reads naturally in Persian.
 *
 * @return string
 */
function cl_document_title_separator() {
	return '—';
}
add_filter( 'document_title_separator', 'cl_document_title_separator' );
