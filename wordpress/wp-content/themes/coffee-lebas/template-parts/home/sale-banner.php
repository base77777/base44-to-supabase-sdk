<?php
/**
 * Sale banner.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_sale_url = add_query_arg( 'on_sale', '1', cl_shop_url() );
?>
<section class="sale-banner" aria-label="<?php esc_attr_e( 'تخفیف ویژه', 'coffee-lebas' ); ?>">
	<?php
	cl_editorial_image(
		'banner-sale',
		array(
			'size'  => 'cl-wide',
			'ratio' => '16 / 9',
			'class' => 'sale-banner__image',
			'sizes' => '100vw',
			'alt'   => __( 'تخفیف ویژه کافه لباس', 'coffee-lebas' ),
		)
	);
	?>
	<div class="sale-banner__scrim" aria-hidden="true"></div>

	<div class="sale-banner__content shell">
		<span class="sale-banner__eyebrow latin">Limited Offer</span>
		<h2 class="sale-banner__title"><?php esc_html_e( 'تا', 'coffee-lebas' ); ?> <span>۳۵٪</span> <?php esc_html_e( 'تخفیف روی کالکشن پاییز', 'coffee-lebas' ); ?></h2>
		<p class="sale-banner__text"><?php esc_html_e( 'فرصت محدود؛ روی منتخبی از مانتو، شومیز و بافت‌های فصل.', 'coffee-lebas' ); ?></p>
		<a href="<?php echo esc_url( $cl_sale_url ); ?>" class="btn btn--rose"><?php esc_html_e( 'مشاهده تخفیف‌ها', 'coffee-lebas' ); ?></a>
	</div>
</section>
