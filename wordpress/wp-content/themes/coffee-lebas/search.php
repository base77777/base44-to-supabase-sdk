<?php
/**
 * Search results. Product searches reuse the shop archive layout so the
 * experience and the filters stay identical.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_is_product_search = isset( $_GET['post_type'] ) && 'product' === sanitize_key( wp_unslash( $_GET['post_type'] ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended

get_header();

if ( $cl_is_product_search ) {
	get_template_part( 'template-parts/woo/archive-product' );
} else {
	?>
	<div class="page">
		<div class="shell">
			<header class="page-head">
				<span class="eyebrow"><?php esc_html_e( 'جستجو', 'coffee-lebas' ); ?></span>
				<h1 class="page-title">
					<?php
					printf(
						/* translators: %s: search term */
						esc_html__( 'نتایج جستجو برای «%s»', 'coffee-lebas' ),
						esc_html( get_search_query() )
					);
					?>
				</h1>
			</header>

			<div class="prose">
				<?php if ( have_posts() ) : ?>
					<?php
					while ( have_posts() ) :
						the_post();
						?>
						<article <?php post_class(); ?>>
							<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
							<p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 34 ) ); ?></p>
						</article>
						<?php
					endwhile;

					the_posts_pagination();
				else :
					?>
					<p><?php esc_html_e( 'نتیجه‌ای پیدا نشد. عبارت دیگری را امتحان کنید.', 'coffee-lebas' ); ?></p>
					<a href="<?php echo esc_url( cl_shop_url() ); ?>" class="btn btn--solid"><?php esc_html_e( 'مشاهده فروشگاه', 'coffee-lebas' ); ?></a>
				<?php endif; ?>
			</div>
		</div>
	</div>
	<?php
}

get_footer();
