<?php
/**
 * About the brand — editorial split with the design's stats.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_stats = apply_filters(
	'cl_brand_stats',
	array(
		array(
			'value' => '۸',
			'label' => __( 'سال تجربه در پوشاک زنانه', 'coffee-lebas' ),
		),
		array(
			'value' => '۱۲٬۰۰۰+',
			'label' => __( 'مشتری همراه کافه لباس', 'coffee-lebas' ),
		),
		array(
			'value' => '۴۰+',
			'label' => __( 'قطعه در هر فصل', 'coffee-lebas' ),
		),
	)
);

$cl_about_page = get_page_by_path( 'about' );
$cl_about_url  = $cl_about_page ? get_permalink( $cl_about_page ) : home_url( '/about/' );
?>
<section class="section about-brand">
	<div class="shell split split--reverse">
		<div class="reveal split__panel">
			<span class="eyebrow"><?php esc_html_e( 'درباره کافه لباس', 'coffee-lebas' ); ?></span>
			<h2 class="split__title"><?php esc_html_e( 'لباسی که شبیه خودت باشد', 'coffee-lebas' ); ?></h2>
			<p class="split__text">
				<?php esc_html_e( 'کافه لباس از یک باور ساده شروع شد: لباس خوب، لباسی است که در آن احساس خودت را داشته باشی. ما هر قطعه را با پارچه‌ای انتخاب می‌کنیم که سال‌ها بماند و برشی که برای بدن واقعی طراحی شده باشد — نه فقط برای عکس.', 'coffee-lebas' ); ?>
			</p>

			<div class="about-brand__stats">
				<?php foreach ( $cl_stats as $cl_stat ) : ?>
					<div>
						<span class="about-brand__value"><?php echo esc_html( $cl_stat['value'] ); ?></span>
						<span class="about-brand__label"><?php echo esc_html( $cl_stat['label'] ); ?></span>
					</div>
				<?php endforeach; ?>
			</div>

			<a href="<?php echo esc_url( $cl_about_url ); ?>" class="btn"><?php esc_html_e( 'داستان ما را بخوانید', 'coffee-lebas' ); ?></a>
		</div>

		<div class="reveal split__media" style="--reveal-delay:120ms">
			<?php cl_editorial_image( 'about-coffee-lebas', array( 'alt' => __( 'فضای فروشگاه کافه لباس', 'coffee-lebas' ) ) ); ?>
			<span class="split__caption latin">۱۳۹۶ — Tehran</span>
		</div>
	</div>
</section>
