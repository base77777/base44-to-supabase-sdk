<?php
/**
 * Search overlay — a real WooCommerce product search form.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_terms = get_terms(
	array(
		'taxonomy'   => 'product_cat',
		'hide_empty' => true,
		'number'     => 6,
		'orderby'    => 'count',
		'order'      => 'DESC',
	)
);
?>
<div class="search-overlay" data-search-overlay aria-hidden="true" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'جستجوی محصولات', 'coffee-lebas' ); ?>">
	<button type="button" class="search-overlay__scrim" aria-label="<?php esc_attr_e( 'بستن جستجو', 'coffee-lebas' ); ?>" tabindex="-1" data-close-search></button>

	<div class="search-overlay__panel">
		<form class="search-overlay__form shell" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
			<?php cl_icon( 'search', 22 ); ?>
			<label class="visually-hidden" for="cl-search-field"><?php esc_html_e( 'جستجوی محصول', 'coffee-lebas' ); ?></label>
			<input
				id="cl-search-field"
				type="search"
				name="s"
				value="<?php echo esc_attr( get_search_query() ); ?>"
				placeholder="<?php esc_attr_e( 'نام محصول را جستجو کنید…', 'coffee-lebas' ); ?>"
				autocomplete="off"
				data-search-input
			/>
			<input type="hidden" name="post_type" value="product" />
			<button type="submit" class="visually-hidden"><?php esc_html_e( 'جستجو', 'coffee-lebas' ); ?></button>
			<button type="button" class="search-overlay__close" aria-label="<?php esc_attr_e( 'بستن', 'coffee-lebas' ); ?>" data-close-search>
				<?php cl_icon( 'close', 20 ); ?>
			</button>
		</form>

		<div class="search-overlay__body shell">
			<?php if ( $cl_terms && ! is_wp_error( $cl_terms ) ) : ?>
				<div class="search-overlay__suggest">
					<span class="eyebrow"><?php esc_html_e( 'دسته‌بندی‌ها', 'coffee-lebas' ); ?></span>
					<div class="search-overlay__chips">
						<?php foreach ( $cl_terms as $cl_term ) : ?>
							<a class="chip" href="<?php echo esc_url( get_term_link( $cl_term ) ); ?>"><?php echo esc_html( $cl_term->name ); ?></a>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endif; ?>
		</div>
	</div>
</div>
