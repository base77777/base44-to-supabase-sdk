<?php
/**
 * New collection — editorial split.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="section section--white">
	<div class="shell split">
		<div class="reveal split__media">
			<?php cl_editorial_image( 'collection-new', array( 'alt' => __( 'کالکشن جدید کافه لباس روی مدل', 'coffee-lebas' ) ) ); ?>
			<span class="split__caption latin">Coffee Lebas — New Collection</span>
		</div>

		<div class="reveal split__panel" style="--reveal-delay:120ms">
			<span class="eyebrow"><?php esc_html_e( 'کالکشن جدید', 'coffee-lebas' ); ?></span>
			<h2 class="split__title"><?php esc_html_e( 'سادگی، در کامل‌ترین شکلش', 'coffee-lebas' ); ?></h2>
			<p class="split__text">
				<?php esc_html_e( 'کالکشن جدید کافه لباس با تمرکز بر پارچه‌های طبیعی و برش‌های مینیمال طراحی شده است؛ قطعه‌هایی که در کنار هم، یک استایل آرام و ماندگار می‌سازند. هر لباس در تعداد محدود تولید می‌شود تا کیفیت دوخت، همان‌طور که باید بماند.', 'coffee-lebas' ); ?>
			</p>
			<ul class="split__list">
				<li><?php esc_html_e( 'پارچه‌های طبیعی با دوخت تمیز', 'coffee-lebas' ); ?></li>
				<li><?php esc_html_e( 'برش‌های مینیمال و قابل ست‌شدن', 'coffee-lebas' ); ?></li>
				<li><?php esc_html_e( 'تولید محدود در هر فصل', 'coffee-lebas' ); ?></li>
			</ul>
			<a href="<?php echo esc_url( add_query_arg( 'orderby', 'date', cl_shop_url() ) ); ?>" class="btn"><?php esc_html_e( 'مشاهده کالکشن', 'coffee-lebas' ); ?></a>
		</div>
	</div>
</section>
