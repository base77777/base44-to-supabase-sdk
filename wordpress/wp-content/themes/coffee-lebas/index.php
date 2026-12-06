<?php
/**
 * Fallback template — posts list.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div class="page">
	<div class="shell">
		<header class="page-head">
			<span class="eyebrow"><?php echo esc_html( get_bloginfo( 'name' ) ); ?></span>
			<h1 class="page-title">
				<?php
				if ( is_home() && ! is_front_page() ) {
					single_post_title();
				} else {
					esc_html_e( 'آخرین نوشته‌ها', 'coffee-lebas' );
				}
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
				<p><?php esc_html_e( 'محتوایی برای نمایش وجود ندارد.', 'coffee-lebas' ); ?></p>
			<?php endif; ?>
		</div>
	</div>
</div>
<?php
get_footer();
