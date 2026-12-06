<?php
/**
 * Home banner slider — editorial banners managed in the Customizer.
 *
 * Sits between «انتخاب مشتریان» and «کالکشن جدید». Each slide is a wide image
 * with an editorial text panel (eyebrow, title, note, CTA), circular arrows and
 * dot pagination — the layout of the approved reference banner.
 *
 * Banners are read from the Customizer (up to six). When the owner has not
 * configured any banner yet, three built-in editorial slides are shown so the
 * section never collapses into an empty gap.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_slides = array();

for ( $cl_i = 1; $cl_i <= 6; $cl_i++ ) {
	$cl_image_id = (int) get_theme_mod( 'cl_banner_' . $cl_i . '_image', 0 );
	$cl_title    = trim( (string) get_theme_mod( 'cl_banner_' . $cl_i . '_title', '' ) );

	if ( ! $cl_image_id && '' === $cl_title ) {
		continue;
	}

	$cl_slides[] = array(
		'id'       => $cl_image_id,
		'eyebrow'  => '',
		'title'    => $cl_title,
		'subtitle' => (string) get_theme_mod( 'cl_banner_' . $cl_i . '_subtitle', '' ),
		'cta'      => (string) get_theme_mod( 'cl_banner_' . $cl_i . '_cta', '' ),
		'link'     => (string) get_theme_mod( 'cl_banner_' . $cl_i . '_link', '' ),
	);
}

if ( ! $cl_slides ) {
	$cl_shop = cl_shop_url();

	$cl_slides = array(
		array(
			'id'       => 0,
			'eyebrow'  => __( 'کالکشن پاییز — زمستان ۱۴۰۵', 'coffee-lebas' ),
			'title'    => __( 'استایل تو، امضای توست', 'coffee-lebas' ),
			'subtitle' => __( 'قطعه‌های تازه از کالکشن سرد؛ پارچه‌های نرم و خط‌های تمیز.', 'coffee-lebas' ),
			'cta'      => __( 'مشاهده کالکشن', 'coffee-lebas' ),
			'link'     => $cl_shop,
		),
		array(
			'id'       => 0,
			'eyebrow'  => __( 'پیشنهاد سردبیر', 'coffee-lebas' ),
			'title'    => __( 'منتخب‌های این هفته', 'coffee-lebas' ),
			'subtitle' => __( 'از میان کالکشن، قطعه‌هایی که بیشتر از همه دوست داشتیم.', 'coffee-lebas' ),
			'cta'      => __( 'خرید منتخب‌ها', 'coffee-lebas' ),
			'link'     => add_query_arg( 'orderby', 'featured', $cl_shop ),
		),
		array(
			'id'       => 0,
			'eyebrow'  => __( 'کافه لباس', 'coffee-lebas' ),
			'title'    => __( 'کت‌های ساختارمند', 'coffee-lebas' ),
			'subtitle' => __( 'تناسبی دقیق، رنگی آرام؛ برای روزهایی که باید بدرخشی.', 'coffee-lebas' ),
			'cta'      => __( 'دیدن کالکشن', 'coffee-lebas' ),
			'link'     => add_query_arg( 'orderby', 'popularity', $cl_shop ),
		),
	);
}

$cl_count = count( $cl_slides );
?>
<section class="section section--banners" aria-label="<?php esc_attr_e( 'بنرهای ویژه', 'coffee-lebas' ); ?>">
	<div class="shell">
		<div class="banner-slider" data-banner-slider>
			<div
				class="banner-slider__frame"
				role="group"
				aria-roledescription="carousel"
				aria-label="<?php esc_attr_e( 'بنرهای ویژه کافه لباس', 'coffee-lebas' ); ?>"
			>
				<ul class="banner-slider__track" data-slider-track>
					<?php foreach ( $cl_slides as $cl_index => $cl_slide ) : ?>
						<li
							class="banner-slide"
							data-slide
							role="group"
							aria-roledescription="slide"
							aria-label="<?php echo esc_attr( sprintf( '%1$s / %2$s', cl_fa_digits( $cl_index + 1 ), cl_fa_digits( $cl_count ) ) ); ?>"
						>
							<?php $cl_inner_class = $cl_slide['id'] ? 'banner-slide__inner' : 'banner-slide__inner banner-slide__inner--plain'; ?>

							<?php if ( $cl_slide['link'] ) : ?>
								<a class="<?php echo esc_attr( $cl_inner_class ); ?>" href="<?php echo esc_url( $cl_slide['link'] ); ?>">
							<?php else : ?>
								<div class="<?php echo esc_attr( $cl_inner_class ); ?>">
							<?php endif; ?>

								<?php if ( $cl_slide['id'] ) : ?>
									<?php
									echo wp_get_attachment_image( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
										$cl_slide['id'],
										'cl-wide',
										false,
										array(
											'class'   => 'banner-slide__img',
											'alt'     => $cl_slide['title'] ? $cl_slide['title'] : __( 'بنر کافه لباس', 'coffee-lebas' ),
											'loading' => 0 === $cl_index ? 'eager' : 'lazy',
										)
									);
									?>
									<span class="banner-slide__scrim" aria-hidden="true"></span>
								<?php endif; ?>

								<?php if ( $cl_slide['title'] || $cl_slide['eyebrow'] ) : ?>
									<span class="banner-slide__panel">
										<?php if ( $cl_slide['eyebrow'] ) : ?>
											<span class="banner-slide__eyebrow"><?php echo esc_html( $cl_slide['eyebrow'] ); ?></span>
										<?php endif; ?>

										<?php if ( $cl_slide['title'] ) : ?>
											<span class="banner-slide__title"><?php echo esc_html( $cl_slide['title'] ); ?></span>
										<?php endif; ?>

										<?php if ( $cl_slide['subtitle'] ) : ?>
											<span class="banner-slide__subtitle"><?php echo esc_html( $cl_slide['subtitle'] ); ?></span>
										<?php endif; ?>

										<?php if ( $cl_slide['cta'] ) : ?>
											<span class="banner-slide__cta">
												<?php echo esc_html( $cl_slide['cta'] ); ?>
												<?php cl_icon( 'arrow', 15 ); ?>
											</span>
										<?php endif; ?>
									</span>
								<?php endif; ?>

							<?php echo $cl_slide['link'] ? '</a>' : '</div>'; ?>
						</li>
					<?php endforeach; ?>
				</ul>

				<?php if ( $cl_count > 1 ) : ?>
					<div class="banner-slider__navs">
						<button type="button" class="banner-slider__nav banner-slider__nav--prev" data-slider-prev aria-label="<?php esc_attr_e( 'بنر قبلی', 'coffee-lebas' ); ?>">
							<?php cl_icon( 'chevron-left', 18 ); ?>
						</button>
						<button type="button" class="banner-slider__nav banner-slider__nav--next" data-slider-next aria-label="<?php esc_attr_e( 'بنر بعدی', 'coffee-lebas' ); ?>">
							<?php cl_icon( 'chevron-left', 18 ); ?>
						</button>
					</div>
				<?php endif; ?>
			</div>

			<?php if ( $cl_count > 1 ) : ?>
				<div class="banner-slider__dots" data-slider-dots></div>
			<?php endif; ?>
		</div>
	</div>
</section>
