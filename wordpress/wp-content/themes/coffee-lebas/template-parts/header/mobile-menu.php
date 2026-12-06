<?php
/**
 * Mobile menu panel.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_secondary = array(
	array(
		'label' => __( 'حساب کاربری', 'coffee-lebas' ),
		'url'   => function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/' ),
	),
	array(
		'label' => __( 'علاقه‌مندی‌ها', 'coffee-lebas' ),
		'url'   => cl_wishlist_url(),
	),
	array(
		'label' => __( 'راهنمای سایزبندی', 'coffee-lebas' ),
		'url'   => home_url( '/size-guide/' ),
	),
	array(
		'label' => __( 'پیگیری سفارش', 'coffee-lebas' ),
		'url'   => function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/' ),
	),
);
?>
<div class="mobile-menu" data-mobile-menu aria-hidden="true" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'منوی موبایل', 'coffee-lebas' ); ?>">
	<button type="button" class="mobile-menu__scrim" aria-label="<?php esc_attr_e( 'بستن منو', 'coffee-lebas' ); ?>" tabindex="-1" data-close-menu></button>

	<div class="mobile-menu__panel">
		<div class="mobile-menu__head">
			<span class="brand__word">COFFEE LEBAS</span>
			<button type="button" class="mobile-menu__close" aria-label="<?php esc_attr_e( 'بستن منو', 'coffee-lebas' ); ?>" data-close-menu>
				<?php cl_icon( 'close', 22 ); ?>
			</button>
		</div>

		<nav class="mobile-menu__nav" aria-label="<?php esc_attr_e( 'منوی اصلی موبایل', 'coffee-lebas' ); ?>">
			<?php foreach ( cl_menu_links() as $cl_index => $cl_item ) : ?>
				<a class="mobile-menu__link" href="<?php echo esc_url( $cl_item['url'] ); ?>" style="--i:<?php echo (int) $cl_index; ?>">
					<span><?php echo esc_html( $cl_item['label'] ); ?></span>
					<?php cl_icon( 'arrow', 16 ); ?>
				</a>
			<?php endforeach; ?>
		</nav>

		<div class="mobile-menu__secondary">
			<?php foreach ( $cl_secondary as $cl_link ) : ?>
				<a href="<?php echo esc_url( $cl_link['url'] ); ?>"><?php echo esc_html( $cl_link['label'] ); ?></a>
			<?php endforeach; ?>
		</div>

		<div class="mobile-menu__foot">
			<a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="mobile-menu__phone"><?php esc_html_e( 'تماس با ما', 'coffee-lebas' ); ?></a>
			<p><?php esc_html_e( 'شنبه تا پنجشنبه، ۱۰:۰۰ تا ۱۹:۰۰', 'coffee-lebas' ); ?></p>
		</div>
	</div>
</div>
