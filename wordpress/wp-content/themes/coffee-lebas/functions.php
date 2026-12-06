<?php
/**
 * Coffee Lebas — theme bootstrap.
 *
 * The theme is self-contained: it needs WordPress, WooCommerce and nothing else.
 * No build step, no npm, no external service.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

define( 'CL_VERSION', '1.2.0' );
define( 'CL_DIR', get_template_directory() );
define( 'CL_URI', get_template_directory_uri() );

require_once CL_DIR . '/inc/setup.php';
require_once CL_DIR . '/inc/enqueue.php';
require_once CL_DIR . '/inc/icons.php';
require_once CL_DIR . '/inc/template-functions.php';
require_once CL_DIR . '/inc/newsletter.php';
require_once CL_DIR . '/inc/wishlist.php';
require_once CL_DIR . '/inc/enamad.php';
require_once CL_DIR . '/inc/customizer.php';

if ( class_exists( 'WooCommerce' ) ) {
	require_once CL_DIR . '/inc/woocommerce.php';
	require_once CL_DIR . '/inc/account.php';
	require_once CL_DIR . '/inc/checkout.php';
}
