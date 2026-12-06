<?php
/**
 * Wishlist page.
 *
 * Template Name: علاقه‌مندی‌ها
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

get_header();

$cl_products = cl_wishlist_products();
?>
<div class="shop-page">
	<div class="shell">
		<?php cl_breadcrumbs(); ?>

		<header class="shop-head">
			<div>
				<span class="eyebrow"><?php esc_html_e( 'انتخاب‌های شما', 'coffee-lebas' ); ?></span>
				<h1 class="shop-title"><?php esc_html_e( 'علاقه‌مندی‌های من', 'coffee-lebas' ); ?></h1>
				<p class="shop-lead"><?php esc_html_e( 'قطعه‌هایی که ذخیره کرده‌اید؛ هر زمان می‌توانید آن‌ها را به سبد خرید اضافه کنید.', 'coffee-lebas' ); ?></p>
			</div>
			<?php if ( $cl_products ) : ?>
				<span class="shop-count">
					<?php
					printf(
						/* translators: %s: product count */
						esc_html__( '%s محصول', 'coffee-lebas' ),
						esc_html( cl_qty( count( $cl_products ) ) )
					);
					?>
				</span>
			<?php endif; ?>
		</header>

		<div class="shop-results">
			<?php if ( $cl_products ) : ?>
				<?php cl_product_grid( $cl_products ); ?>
			<?php else : ?>
				<div class="shop-empty">
					<?php cl_icon( 'heart', 30 ); ?>
					<h2><?php esc_html_e( 'هنوز محصولی را ذخیره نکرده‌اید', 'coffee-lebas' ); ?></h2>
					<p><?php esc_html_e( 'با زدن قلب روی هر محصول، آن را برای بعد نگه دارید.', 'coffee-lebas' ); ?></p>
					<div class="shop-empty__actions">
						<a href="<?php echo esc_url( cl_shop_url() ); ?>" class="btn btn--solid"><?php esc_html_e( 'مشاهده فروشگاه', 'coffee-lebas' ); ?></a>
					</div>
				</div>
			<?php endif; ?>
		</div>
	</div>
</div>
<?php
get_footer();
