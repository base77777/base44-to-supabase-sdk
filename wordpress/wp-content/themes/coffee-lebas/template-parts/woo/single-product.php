<?php
/**
 * Single product — the approved PDP layout on top of WooCommerce's own
 * variation form, stock and price logic.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

while ( have_posts() ) :
	the_post();

	global $product;

	if ( ! $product instanceof WC_Product ) {
		$product = wc_get_product( get_the_ID() );
	}

	$cl_discount = cl_discount_percent( $product );
	$cl_colors   = cl_product_colors( $product );
	$cl_terms    = get_the_terms( $product->get_id(), 'product_cat' );
	$cl_cat_name = $cl_terms && ! is_wp_error( $cl_terms ) ? $cl_terms[0]->name : '';
	$cl_cat_url  = $cl_terms && ! is_wp_error( $cl_terms ) ? get_term_link( $cl_terms[0] ) : cl_shop_url();
	$cl_gallery  = array_filter( array_merge( array( (int) $product->get_image_id() ), $product->get_gallery_image_ids() ) );
	$cl_fabric   = cl_product_attribute( $product, 'fabric' );
	$cl_care     = cl_product_attribute( $product, 'care' );
	$cl_related  = wc_get_related_products( $product->get_id(), 4 );
	?>
	<div class="pdp">
		<div class="shell">
			<?php cl_breadcrumbs(); ?>
		</div>

		<div class="shell pdp__grid">
			<div class="pdp__gallery">
				<div class="pdp__main" data-gallery-main>
					<?php
					cl_media_frame(
						(int) $product->get_image_id(),
						array(
							'ratio' => '4 / 5',
							'size'  => 'cl-card-2x',
							'sizes' => '(max-width: 900px) 100vw, 55vw',
							'eager' => true,
							'alt'   => $product->get_name(),
							'class' => 'pdp__main-image',
						)
					);
					?>
					<?php if ( $cl_discount > 0 ) : ?>
						<span class="pdp__badge"><?php echo esc_html( cl_fa_digits( $cl_discount ) . '٪ ' . __( 'تخفیف', 'coffee-lebas' ) ); ?></span>
					<?php endif; ?>
				</div>

				<?php if ( count( $cl_gallery ) > 1 ) : ?>
					<div class="pdp__thumbs" role="tablist" aria-label="<?php esc_attr_e( 'تصاویر محصول', 'coffee-lebas' ); ?>">
						<?php foreach ( $cl_gallery as $cl_index => $cl_image_id ) : ?>
							<button
								type="button"
								role="tab"
								aria-selected="<?php echo 0 === $cl_index ? 'true' : 'false'; ?>"
								class="pdp__thumb<?php echo 0 === $cl_index ? ' is-active' : ''; ?>"
								data-gallery-thumb
								data-full="<?php echo esc_url( (string) wp_get_attachment_image_url( $cl_image_id, 'cl-card-2x' ) ); ?>"
								data-srcset="<?php echo esc_attr( (string) wp_get_attachment_image_srcset( $cl_image_id, 'cl-card-2x' ) ); ?>"
								aria-label="<?php echo esc_attr( sprintf( /* translators: %s: image number */ __( 'تصویر %s', 'coffee-lebas' ), cl_fa_digits( $cl_index + 1 ) ) ); ?>"
							>
								<?php
								cl_media_frame(
									(int) $cl_image_id,
									array(
										'ratio' => '4 / 5',
										'size'  => 'woocommerce_thumbnail',
										'sizes' => '90px',
										'alt'   => $product->get_name(),
									)
								);
								?>
							</button>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>
			</div>

			<div class="pdp__info">
				<div class="pdp__info-inner">
					<a href="<?php echo esc_url( $cl_cat_url ); ?>" class="pdp__cat eyebrow eyebrow--plain"><?php echo esc_html( $cl_cat_name ); ?></a>

					<h1 class="pdp__name"><?php the_title(); ?></h1>

					<div class="pdp__price-row">
						<span class="pdp__price"><?php echo esc_html( cl_price( (float) $product->get_price() ) ); ?></span>
						<span class="pdp__unit"><?php echo esc_html( cl_currency() ); ?></span>
						<?php if ( $product->is_on_sale() ) : ?>
							<span class="price__was">
								<?php
								$cl_regular = $product->is_type( 'variable' )
									? $product->get_variation_regular_price( 'min', true )
									: $product->get_regular_price();
								echo esc_html( cl_price( $cl_regular ) );
								?>
							</span>
							<?php if ( $cl_discount > 0 ) : ?>
								<span class="pdp__discount"><?php echo esc_html( cl_fa_digits( $cl_discount ) . '٪' ); ?></span>
							<?php endif; ?>
						<?php endif; ?>
					</div>

					<?php if ( $product->get_short_description() ) : ?>
						<p class="pdp__lead"><?php echo wp_kses_post( $product->get_short_description() ); ?></p>
					<?php endif; ?>

					<?php if ( $cl_colors ) : ?>
						<div class="pdp__option">
							<div class="pdp__option-head">
								<span class="pdp__option-label"><?php esc_html_e( 'رنگ', 'coffee-lebas' ); ?></span>
							</div>
							<div class="pdp__colors">
								<?php foreach ( $cl_colors as $cl_color ) : ?>
									<span class="pdp__color" style="background:<?php echo esc_attr( $cl_color['hex'] ); ?>" title="<?php echo esc_attr( $cl_color['name'] ); ?>"></span>
								<?php endforeach; ?>
							</div>
						</div>
					<?php endif; ?>

					<?php
					/**
					 * WooCommerce's own add-to-cart form: variations, stock, prices.
					 * product.js turns the attribute selects into swatches/buttons
					 * while keeping the selects as the source of truth.
					 */
					woocommerce_template_single_add_to_cart();
					?>

					<ul class="pdp__trust">
						<li>
							<?php cl_icon( 'truck', 18 ); ?>
							<?php
							printf(
								/* translators: %s: formatted amount */
								esc_html__( 'ارسال رایگان بالای %s تومان', 'coffee-lebas' ),
								esc_html( cl_price( cl_free_shipping_threshold() ) )
							);
							?>
						</li>
						<li><?php cl_icon( 'refresh', 18 ); ?><?php esc_html_e( '۷ روز مهلت بازگشت کالا', 'coffee-lebas' ); ?></li>
						<li><?php cl_icon( 'shield', 18 ); ?><?php esc_html_e( 'پرداخت امن و بسته‌بندی هدیه', 'coffee-lebas' ); ?></li>
					</ul>

					<?php if ( $product->get_sku() ) : ?>
						<p class="pdp__sku"><?php printf( /* translators: %s: SKU */ esc_html__( 'کد محصول: %s', 'coffee-lebas' ), esc_html( $product->get_sku() ) ); ?></p>
					<?php endif; ?>
				</div>
			</div>
		</div>

		<div class="shell pdp__details">
			<div class="pdp__accordions">
				<details class="accordion" open>
					<summary>
						<span><?php esc_html_e( 'توضیحات محصول', 'coffee-lebas' ); ?></span>
						<?php cl_icon( 'chevron-down', 16 ); ?>
					</summary>
					<div class="accordion__body">
						<?php the_content(); ?>
					</div>
				</details>

				<?php if ( $cl_fabric ) : ?>
					<details class="accordion">
						<summary>
							<span><?php esc_html_e( 'مشخصات پارچه', 'coffee-lebas' ); ?></span>
							<?php cl_icon( 'chevron-down', 16 ); ?>
						</summary>
						<div class="accordion__body"><p><?php echo esc_html( $cl_fabric ); ?></p></div>
					</details>
				<?php endif; ?>

				<?php if ( $cl_care ) : ?>
					<details class="accordion">
						<summary>
							<span><?php esc_html_e( 'شرایط نگهداری', 'coffee-lebas' ); ?></span>
							<?php cl_icon( 'chevron-down', 16 ); ?>
						</summary>
						<div class="accordion__body"><p><?php echo esc_html( $cl_care ); ?></p></div>
					</details>
				<?php endif; ?>

				<details class="accordion">
					<summary>
						<span><?php esc_html_e( 'ارسال و بازگشت', 'coffee-lebas' ); ?></span>
						<?php cl_icon( 'chevron-down', 16 ); ?>
					</summary>
					<div class="accordion__body">
						<p><?php esc_html_e( 'سفارش‌های تهران در ۱ تا ۲ روز کاری و شهرستان‌ها در ۲ تا ۴ روز کاری ارسال می‌شوند. تا ۷ روز پس از دریافت، در صورت عدم استفاده و سالم بودن برچسب، امکان بازگشت کالا وجود دارد.', 'coffee-lebas' ); ?></p>
						<a href="<?php echo esc_url( home_url( '/shipping/' ) ); ?>" class="link-underline"><?php esc_html_e( 'روش‌های ارسال', 'coffee-lebas' ); ?></a>
					</div>
				</details>
			</div>
		</div>

		<?php if ( $cl_related ) : ?>
			<section class="section section--white pdp__related">
				<div class="shell">
					<?php
					cl_section_heading(
						array(
							'eyebrow'    => __( 'استایل را کامل کن', 'coffee-lebas' ),
							'title'      => __( 'محصولات مشابه', 'coffee-lebas' ),
							'link_label' => __( 'مشاهده فروشگاه', 'coffee-lebas' ),
							'link_url'   => $cl_cat_url,
						)
					);

					cl_product_grid( array_filter( array_map( 'wc_get_product', $cl_related ) ) );
					?>
				</div>
			</section>
		<?php endif; ?>

		<div class="pdp__mobile-bar">
			<div>
				<span class="pdp__mobile-price"><?php echo esc_html( cl_price( (float) $product->get_price() ) ); ?></span>
				<span class="pdp__unit"><?php echo esc_html( cl_currency() ); ?></span>
			</div>
			<button type="button" class="btn btn--solid" data-scroll-to-cart><?php esc_html_e( 'افزودن به سبد', 'coffee-lebas' ); ?></button>
		</div>
	</div>
	<?php
endwhile;
