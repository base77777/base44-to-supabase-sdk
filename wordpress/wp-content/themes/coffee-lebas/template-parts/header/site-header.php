<?php
/**
 * Site header: brand, primary navigation, utility actions.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_account_url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/' );
$cl_cart_url    = function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/' );
$cl_cart_count  = cl_cart_count();
$cl_fav_count   = cl_wishlist_count();
?>
<header class="site-header" data-site-header>
	<div class="site-header__inner shell">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php echo esc_attr( get_bloginfo( 'name' ) . ' — ' . __( 'صفحه اصلی', 'coffee-lebas' ) ); ?>">
			<?php if ( has_custom_logo() ) : ?>
				<?php
				$cl_logo_id = get_theme_mod( 'custom_logo' );
				echo wp_get_attachment_image( $cl_logo_id, 'full', false, array( 'class' => 'brand__logo' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				?>
			<?php else : ?>
				<span class="brand__word"><?php echo esc_html( 'COFFEE LEBAS' ); ?></span>
				<span class="brand__fa"><?php echo esc_html( 'کافه لباس' ); ?></span>
			<?php endif; ?>
		</a>

		<?php cl_primary_nav(); ?>

		<div class="header-actions">
			<button type="button" class="icon-btn" aria-label="<?php esc_attr_e( 'جستجوی محصولات', 'coffee-lebas' ); ?>" data-open-search>
				<?php cl_icon( 'search' ); ?>
			</button>

			<a href="<?php echo esc_url( $cl_account_url ); ?>" class="icon-btn" aria-label="<?php esc_attr_e( 'حساب کاربری', 'coffee-lebas' ); ?>">
				<?php cl_icon( 'user' ); ?>
			</a>

			<a href="<?php echo esc_url( cl_wishlist_url() ); ?>" class="icon-btn" aria-label="<?php esc_attr_e( 'علاقه‌مندی‌ها', 'coffee-lebas' ); ?>">
				<?php cl_icon( 'heart' ); ?>
				<span class="icon-btn__count js-wishlist-count"<?php echo $cl_fav_count ? '' : ' hidden'; ?>><?php echo esc_html( cl_qty( $cl_fav_count ) ); ?></span>
			</a>

			<a href="<?php echo esc_url( $cl_cart_url ); ?>" class="icon-btn" aria-label="<?php esc_attr_e( 'سبد خرید', 'coffee-lebas' ); ?>" data-open-cart>
				<?php cl_icon( 'bag' ); ?>
				<span class="icon-btn__count js-cart-count"<?php echo $cl_cart_count ? '' : ' hidden'; ?>><?php echo esc_html( cl_qty( $cl_cart_count ) ); ?></span>
			</a>

			<button type="button" class="icon-btn icon-btn--menu" aria-label="<?php esc_attr_e( 'باز کردن منو', 'coffee-lebas' ); ?>" data-open-menu>
				<?php cl_icon( 'menu' ); ?>
			</button>
		</div>
	</div>
</header>
