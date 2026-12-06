<?php
/**
 * 404.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div class="page">
	<div class="shell">
		<div class="shop-empty">
			<?php cl_icon( 'search', 30 ); ?>
			<h1 class="page-title"><?php esc_html_e( 'این صفحه پیدا نشد', 'coffee-lebas' ); ?></h1>
			<p><?php esc_html_e( 'ممکن است نشانی تغییر کرده باشد یا محصول از فروشگاه حذف شده باشد.', 'coffee-lebas' ); ?></p>
			<div class="shop-empty__actions">
				<a href="<?php echo esc_url( cl_shop_url() ); ?>" class="btn btn--solid"><?php esc_html_e( 'مشاهده فروشگاه', 'coffee-lebas' ); ?></a>
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn"><?php esc_html_e( 'صفحه اصلی', 'coffee-lebas' ); ?></a>
			</div>
		</div>
	</div>
</div>
<?php
get_footer();
