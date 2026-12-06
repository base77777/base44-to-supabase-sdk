<?php
/**
 * Shop filter panel — rendered inside the sidebar and inside the mobile drawer.
 *
 * A plain GET form: every control is a real input, so filtering works without
 * JavaScript and the resulting URL is shareable.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_categories = get_terms(
	array(
		'taxonomy'   => 'product_cat',
		'hide_empty' => true,
		'parent'     => 0,
	)
);
$cl_colors = taxonomy_exists( 'pa_color' ) ? get_terms(
	array(
		'taxonomy'   => 'pa_color',
		'hide_empty' => true,
	)
) : array();
$cl_sizes = taxonomy_exists( 'pa_size' ) ? get_terms(
	array(
		'taxonomy'   => 'pa_size',
		'hide_empty' => true,
	)
) : array();

$cl_selected_cats   = cl_filter_list( 'product_cat' );
$cl_selected_colors = cl_filter_list( 'pa_color' );
$cl_selected_sizes  = cl_filter_list( 'pa_size' );
$cl_bounds           = cl_price_bounds();
$cl_min              = isset( $_GET['min_price'] ) ? (int) $_GET['min_price'] : $cl_bounds['min']; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
$cl_max              = isset( $_GET['max_price'] ) ? (int) $_GET['max_price'] : $cl_bounds['max']; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
$cl_sale             = ! empty( $_GET['on_sale'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
$cl_step             = 50000;
?>
<form class="filter-panel" method="get" action="<?php echo esc_url( cl_shop_url() ); ?>" data-filter-form>
	<input type="hidden" name="post_type" value="product" />
	<?php cl_hidden_filter_inputs( array( 'post_type', 'product_cat', 'pa_color', 'pa_size', 'min_price', 'max_price', 'on_sale' ) ); ?>

	<?php if ( $cl_categories && ! is_wp_error( $cl_categories ) ) : ?>
		<div class="filter-block">
			<h3 class="filter-block__title"><?php esc_html_e( 'دسته‌بندی', 'coffee-lebas' ); ?></h3>
			<ul class="filter-list">
				<?php foreach ( $cl_categories as $cl_term ) : ?>
					<?php $cl_checked = in_array( $cl_term->slug, $cl_selected_cats, true ); ?>
					<li>
						<label class="filter-check<?php echo $cl_checked ? ' is-checked' : ''; ?>">
							<input type="checkbox" name="product_cat[]" value="<?php echo esc_attr( $cl_term->slug ); ?>"<?php checked( $cl_checked ); ?> />
							<span class="filter-check__box" aria-hidden="true"><?php cl_icon( 'check', 11 ); ?></span>
							<span class="filter-check__label"><?php echo esc_html( $cl_term->name ); ?></span>
							<span class="filter-check__count"><?php echo esc_html( cl_qty( $cl_term->count ) ); ?></span>
						</label>
					</li>
				<?php endforeach; ?>
			</ul>
		</div>
	<?php endif; ?>

	<div class="filter-block">
		<h3 class="filter-block__title"><?php esc_html_e( 'قیمت', 'coffee-lebas' ); ?></h3>
		<div class="price-filter">
			<div class="price-filter__values">
				<span data-price-min-label><?php echo esc_html( cl_price( $cl_min ) ); ?></span>
				<span class="price-filter__dash">—</span>
				<span data-price-max-label><?php echo esc_html( cl_price( $cl_max ) ); ?></span>
			</div>
			<label class="price-filter__slider">
				<span><?php esc_html_e( 'از', 'coffee-lebas' ); ?></span>
				<input type="range" name="min_price" min="<?php echo (int) $cl_bounds['min']; ?>" max="<?php echo (int) $cl_bounds['max']; ?>" step="<?php echo (int) $cl_step; ?>" value="<?php echo (int) $cl_min; ?>" data-price-min />
			</label>
			<label class="price-filter__slider">
				<span><?php esc_html_e( 'تا', 'coffee-lebas' ); ?></span>
				<input type="range" name="max_price" min="<?php echo (int) $cl_bounds['min']; ?>" max="<?php echo (int) $cl_bounds['max']; ?>" step="<?php echo (int) $cl_step; ?>" value="<?php echo (int) $cl_max; ?>" data-price-max />
			</label>
			<p class="price-filter__note">
				<?php
				printf(
					/* translators: %s: formatted amount */
					esc_html__( 'ارسال رایگان برای خرید بالای %s تومان', 'coffee-lebas' ),
					esc_html( cl_price( cl_free_shipping_threshold() ) )
				);
				?>
			</p>
		</div>
	</div>

	<?php if ( $cl_colors && ! is_wp_error( $cl_colors ) ) : ?>
		<div class="filter-block">
			<h3 class="filter-block__title"><?php esc_html_e( 'رنگ', 'coffee-lebas' ); ?></h3>
			<div class="filter-swatches">
				<?php foreach ( $cl_colors as $cl_term ) : ?>
					<?php $cl_checked = in_array( $cl_term->slug, $cl_selected_colors, true ); ?>
					<label class="filter-swatch<?php echo $cl_checked ? ' is-checked' : ''; ?>" title="<?php echo esc_attr( $cl_term->name ); ?>">
						<input type="checkbox" name="pa_color[]" value="<?php echo esc_attr( $cl_term->slug ); ?>"<?php checked( $cl_checked ); ?> />
						<span style="background:<?php echo esc_attr( cl_color_hex( $cl_term ) ); ?>"></span>
						<span class="filter-swatch__name"><?php echo esc_html( $cl_term->name ); ?></span>
					</label>
				<?php endforeach; ?>
			</div>
		</div>
	<?php endif; ?>

	<?php if ( $cl_sizes && ! is_wp_error( $cl_sizes ) ) : ?>
		<div class="filter-block">
			<h3 class="filter-block__title"><?php esc_html_e( 'سایز', 'coffee-lebas' ); ?></h3>
			<div class="filter-sizes">
				<?php foreach ( $cl_sizes as $cl_term ) : ?>
					<?php $cl_checked = in_array( $cl_term->slug, $cl_selected_sizes, true ); ?>
					<label class="filter-size<?php echo $cl_checked ? ' is-checked' : ''; ?>">
						<input type="checkbox" name="pa_size[]" value="<?php echo esc_attr( $cl_term->slug ); ?>"<?php checked( $cl_checked ); ?> />
						<?php echo esc_html( $cl_term->name ); ?>
					</label>
				<?php endforeach; ?>
			</div>
		</div>
	<?php endif; ?>

	<div class="filter-block">
		<label class="filter-check<?php echo $cl_sale ? ' is-checked' : ''; ?>">
			<input type="checkbox" name="on_sale" value="1"<?php checked( $cl_sale ); ?> />
			<span class="filter-check__box" aria-hidden="true"><?php cl_icon( 'check', 11 ); ?></span>
			<span class="filter-check__label"><?php esc_html_e( 'فقط محصولات تخفیف‌دار', 'coffee-lebas' ); ?></span>
		</label>
	</div>

	<button type="submit" class="filter-reset" data-filter-submit><?php esc_html_e( 'اعمال فیلترها', 'coffee-lebas' ); ?></button>
	<a class="filter-reset filter-reset--clear" href="<?php echo esc_url( cl_shop_url() ); ?>"><?php esc_html_e( 'حذف همه فیلترها', 'coffee-lebas' ); ?></a>
</form>
