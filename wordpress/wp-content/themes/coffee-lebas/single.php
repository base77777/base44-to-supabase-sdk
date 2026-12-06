<?php
/**
 * Single post.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<div class="page">
	<div class="shell">
		<?php cl_breadcrumbs(); ?>

		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<header class="page-head">
				<span class="eyebrow"><?php echo esc_html( cl_fa_digits( get_the_date() ) ); ?></span>
				<h1 class="page-title"><?php the_title(); ?></h1>
			</header>

			<div class="prose">
				<?php the_content(); ?>
			</div>
			<?php
		endwhile;
		?>
	</div>
</div>
<?php
get_footer();
