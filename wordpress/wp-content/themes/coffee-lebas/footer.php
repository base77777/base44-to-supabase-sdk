<?php
/**
 * Footer, overlays and the cart drawer.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;
?>
</main>

<?php get_template_part( 'template-parts/footer/site-footer' ); ?>

<?php get_template_part( 'template-parts/header/search-overlay' ); ?>
<?php get_template_part( 'template-parts/header/mobile-menu' ); ?>

<?php if ( function_exists( 'WC' ) ) : ?>
	<div class="cart-drawer" data-cart-drawer aria-hidden="true" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'سبد خرید', 'coffee-lebas' ); ?>">
		<button type="button" class="cart-drawer__scrim" aria-label="<?php esc_attr_e( 'بستن سبد خرید', 'coffee-lebas' ); ?>" tabindex="-1" data-close-cart></button>
		<?php get_template_part( 'template-parts/cart/drawer' ); ?>
	</div>
<?php endif; ?>

<?php wp_footer(); ?>
</body>
</html>
