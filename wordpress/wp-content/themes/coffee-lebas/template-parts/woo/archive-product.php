<?php
/**
 * Shop archive — the approved archive layout with a GET filter panel.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_term  = is_product_taxonomy() ? get_queried_object() : null;
$cl_count = (int) $GLOBALS['wp_query']->found_posts;

$cl_title = $cl_term instanceof WP_Term ? $cl_term->name : __( 'فروشگاه کافه لباس', 'coffee-lebas' );
$cl_lead  = $cl_term instanceof WP_Term && $cl_term->description
	? $cl_term->description
	: __( 'همه قطعه‌ها با پارچه‌های انتخاب‌شده و برش‌های مینیمال؛ فیلترها را برای رسیدن سریع‌تر به انتخاب خودت به کار ببر.', 'coffee-lebas' );

if ( ! empty( $_GET['on_sale'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$cl_title = __( 'تخفیف‌های ویژه', 'coffee-lebas' );
}

// Product searches reuse this archive layout, so the heading has to name the
// query instead of falling back to the shop title.
if ( is_search() ) {
	/* translators: %s: search term */
	$cl_title = sprintf( __( 'نتایج جستجو برای «%s»', 'coffee-lebas' ), get_search_query() );
}

$cl_active_cats   = cl_filter_list( 'product_cat' );
$cl_active_colors = cl_filter_list( 'pa_color' );
$cl_active_sizes  = cl_filter_list( 'pa_size' );
$cl_active_count  = count( $cl_active_cats ) + count( $cl_active_colors ) + count( $cl_active_sizes ) + ( ! empty( $_GET['on_sale'] ) ? 1 : 0 );
?>
<div class="shop-page">
	<div class="shell">
		<?php cl_breadcrumbs(); ?>

		<header class="shop-head">
			<div>
				<span class="eyebrow"><?php esc_html_e( 'کالکشن کافه لباس', 'coffee-lebas' ); ?></span>
				<h1 class="shop-title"><?php echo esc_html( $cl_title ); ?></h1>
				<p class="shop-lead"><?php echo esc_html( wp_strip_all_tags( $cl_lead ) ); ?></p>
			</div>
			<span class="shop-count">
				<?php
				printf(
					/* translators: %s: product count */
					esc_html__( '%s محصول', 'coffee-lebas' ),
					esc_html( cl_qty( $cl_count ) )
				);
				?>
			</span>
		</header>

		<?php if ( function_exists( 'woocommerce_output_all_notices' ) ) : ?>
			<div class="cl-notices"><?php woocommerce_output_all_notices(); ?></div>
		<?php endif; ?>

		<div class="shop-toolbar">
			<form class="shop-search" role="search" method="get" action="<?php echo esc_url( cl_shop_url() ); ?>">
				<?php cl_icon( 'search', 17 ); ?>
				<label class="visually-hidden" for="cl-shop-search"><?php esc_html_e( 'جستجوی محصولات', 'coffee-lebas' ); ?></label>
				<input
					id="cl-shop-search"
					type="search"
					name="s"
					value="<?php echo esc_attr( get_search_query() ); ?>"
					placeholder="<?php esc_attr_e( 'جستجو بر اساس نام محصول…', 'coffee-lebas' ); ?>"
				/>
				<input type="hidden" name="post_type" value="product" />
				<?php cl_hidden_filter_inputs( array( 's', 'post_type' ) ); ?>
			</form>

			<div class="shop-toolbar__actions">
				<button type="button" class="shop-filter-toggle" data-open-filters>
					<?php cl_icon( 'filter', 17 ); ?>
					<?php esc_html_e( 'فیلترها', 'coffee-lebas' ); ?>
					<?php if ( $cl_active_count > 0 ) : ?>
						<span class="shop-filter-toggle__count"><?php echo esc_html( cl_qty( $cl_active_count ) ); ?></span>
					<?php endif; ?>
				</button>

				<form class="shop-sort" method="get" action="<?php echo esc_url( cl_shop_url() ); ?>">
					<label class="visually-hidden" for="cl-sort"><?php esc_html_e( 'مرتب‌سازی', 'coffee-lebas' ); ?></label>
					<?php cl_hidden_filter_inputs( array( 'orderby' ) ); ?>
					<select id="cl-sort" name="orderby" data-auto-submit>
						<?php foreach ( cl_sort_options() as $cl_value => $cl_label ) : ?>
							<option value="<?php echo esc_attr( $cl_value ); ?>"<?php selected( cl_current_sort(), $cl_value ); ?>><?php echo esc_html( $cl_label ); ?></option>
						<?php endforeach; ?>
					</select>
					<?php cl_icon( 'chevron-down', 15 ); ?>
					<noscript><button type="submit"><?php esc_html_e( 'اعمال', 'coffee-lebas' ); ?></button></noscript>
				</form>
			</div>
		</div>

		<?php if ( $cl_active_count > 0 ) : ?>
			<div class="active-filters">
				<?php foreach ( $cl_active_cats as $cl_slug ) : ?>
					<?php $cl_term_obj = get_term_by( 'slug', $cl_slug, 'product_cat' ); ?>
					<a class="active-chip" href="<?php echo esc_url( cl_filter_toggle_url( 'product_cat', $cl_slug ) ); ?>">
						<?php echo esc_html( $cl_term_obj ? $cl_term_obj->name : $cl_slug ); ?>
						<?php cl_icon( 'close', 12 ); ?>
					</a>
				<?php endforeach; ?>

				<?php foreach ( $cl_active_colors as $cl_slug ) : ?>
					<?php $cl_term_obj = get_term_by( 'slug', $cl_slug, 'pa_color' ); ?>
					<a class="active-chip" href="<?php echo esc_url( cl_filter_toggle_url( 'pa_color', $cl_slug ) ); ?>">
						<?php echo esc_html( $cl_term_obj ? $cl_term_obj->name : $cl_slug ); ?>
						<?php cl_icon( 'close', 12 ); ?>
					</a>
				<?php endforeach; ?>

				<?php foreach ( $cl_active_sizes as $cl_slug ) : ?>
					<?php $cl_term_obj = get_term_by( 'slug', $cl_slug, 'pa_size' ); ?>
					<a class="active-chip" href="<?php echo esc_url( cl_filter_toggle_url( 'pa_size', $cl_slug ) ); ?>">
						<?php echo esc_html( $cl_term_obj ? $cl_term_obj->name : strtoupper( $cl_slug ) ); ?>
						<?php cl_icon( 'close', 12 ); ?>
					</a>
				<?php endforeach; ?>

				<?php if ( ! empty( $_GET['on_sale'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification.Recommended ?>
					<a class="active-chip" href="<?php echo esc_url( add_query_arg( cl_filter_params( array( 'on_sale' ) ), cl_shop_url() ) ); ?>">
						<?php esc_html_e( 'تخفیف‌دار', 'coffee-lebas' ); ?>
						<?php cl_icon( 'close', 12 ); ?>
					</a>
				<?php endif; ?>

				<a class="active-filters__clear" href="<?php echo esc_url( cl_shop_url() ); ?>"><?php esc_html_e( 'حذف فیلترها', 'coffee-lebas' ); ?></a>
			</div>
		<?php endif; ?>

		<div class="shop-body">
			<aside class="shop-sidebar" aria-label="<?php esc_attr_e( 'فیلتر محصولات', 'coffee-lebas' ); ?>">
				<?php get_template_part( 'template-parts/woo/filters' ); ?>
			</aside>

			<div class="shop-results">
				<?php if ( have_posts() ) : ?>
					<div class="product-grid">
						<?php
						while ( have_posts() ) :
							the_post();
							wc_get_template_part( 'content', 'product' );
						endwhile;
						?>
					</div>

					<?php woocommerce_pagination(); ?>
				<?php else : ?>
					<div class="shop-empty">
						<?php cl_icon( 'search', 30 ); ?>
						<h2><?php esc_html_e( 'محصولی با این فیلترها پیدا نشد', 'coffee-lebas' ); ?></h2>
						<p><?php esc_html_e( 'فیلترها را کمی بازتر کنید یا از میان همه محصولات انتخاب کنید.', 'coffee-lebas' ); ?></p>
						<div class="shop-empty__actions">
							<a href="<?php echo esc_url( cl_shop_url() ); ?>" class="btn btn--solid"><?php esc_html_e( 'حذف فیلترها', 'coffee-lebas' ); ?></a>
							<a href="<?php echo esc_url( add_query_arg( 'orderby', 'popularity', cl_shop_url() ) ); ?>" class="btn"><?php esc_html_e( 'پرفروش‌ترین‌ها', 'coffee-lebas' ); ?></a>
						</div>
					</div>
				<?php endif; ?>
			</div>
		</div>
	</div>

	<div class="filter-drawer" data-filter-drawer aria-hidden="true" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'فیلتر محصولات', 'coffee-lebas' ); ?>">
		<button type="button" class="filter-drawer__scrim" aria-label="<?php esc_attr_e( 'بستن فیلترها', 'coffee-lebas' ); ?>" tabindex="-1" data-close-filters></button>
		<div class="filter-drawer__panel">
			<header class="filter-drawer__head">
				<h2><?php esc_html_e( 'فیلترها', 'coffee-lebas' ); ?></h2>
				<button type="button" aria-label="<?php esc_attr_e( 'بستن', 'coffee-lebas' ); ?>" data-close-filters><?php cl_icon( 'close', 20 ); ?></button>
			</header>
			<div class="filter-drawer__body">
				<?php get_template_part( 'template-parts/woo/filters' ); ?>
			</div>
			<footer class="filter-drawer__foot">
				<button type="button" class="btn btn--solid btn--block" data-close-filters>
					<?php
					printf(
						/* translators: %s: product count */
						esc_html__( 'نمایش %s محصول', 'coffee-lebas' ),
						esc_html( cl_qty( $cl_count ) )
					);
					?>
				</button>
			</footer>
		</div>
	</div>
</div>
