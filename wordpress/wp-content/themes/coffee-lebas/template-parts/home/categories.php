<?php
/**
 * Category showcase — WooCommerce product categories with their images.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_categories = get_terms(
	array(
		'taxonomy'   => 'product_cat',
		'hide_empty' => true,
		'parent'     => 0,
		'number'     => 4,
		'orderby'    => 'menu_order',
		'order'      => 'ASC',
	)
);

if ( is_wp_error( $cl_categories ) || ! $cl_categories ) {
	return;
}
?>
<section class="section section--white category-showcase" id="categories">
	<div class="shell">
		<?php
		cl_section_heading(
			array(
				'eyebrow'    => __( 'دسته‌بندی محصولات', 'coffee-lebas' ),
				'title'      => __( 'کالکشن را انتخاب کن', 'coffee-lebas' ),
				'lead'       => __( 'از مانتوهای روزمره تا لباس‌های مجلسی؛ هر دسته با پارچه و برشی متفاوت انتخاب شده است.', 'coffee-lebas' ),
				'link_label' => __( 'همه محصولات', 'coffee-lebas' ),
				'link_url'   => cl_shop_url(),
			)
		);
		?>

		<div class="category-grid">
			<?php foreach ( $cl_categories as $cl_index => $cl_term ) : ?>
				<?php
				$cl_thumb_id = (int) get_term_meta( $cl_term->term_id, 'thumbnail_id', true );
				echo cl_reveal_open( ( $cl_index % 4 ) * 60 ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				?>
				<a href="<?php echo esc_url( get_term_link( $cl_term ) ); ?>" class="category-tile">
					<?php
					cl_media_frame(
						$cl_thumb_id,
						array(
							'ratio' => '4 / 5',
							'class' => 'category-tile__media',
							'alt'   => $cl_term->name,
						)
					);
					?>
					<span class="category-tile__veil" aria-hidden="true"></span>
					<span class="category-tile__label">
						<span class="category-tile__name"><?php echo esc_html( $cl_term->name ); ?></span>
						<span class="category-tile__en latin"><?php echo esc_html( $cl_term->slug ); ?></span>
					</span>
					<span class="category-tile__cta" aria-hidden="true"><?php cl_icon( 'arrow', 16 ); ?></span>
				</a>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
