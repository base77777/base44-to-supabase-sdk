<?php
/**
 * Generic page — content pages (about, contact, terms, shipping, size guide…)
 * and the WooCommerce cart/checkout/account endpoints.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

get_header();

$cl_is_woo_endpoint = ( function_exists( 'is_cart' ) && is_cart() )
	|| ( function_exists( 'is_checkout' ) && is_checkout() )
	|| ( function_exists( 'is_account_page' ) && is_account_page() );
?>
<div class="page<?php echo $cl_is_woo_endpoint ? ' page--woo' : ''; ?>">
	<div class="shell">
		<?php cl_breadcrumbs(); ?>

		<?php if ( ! $cl_is_woo_endpoint ) : ?>
			<header class="page-head">
				<span class="eyebrow"><?php echo esc_html( get_bloginfo( 'name' ) ); ?></span>
				<h1 class="page-title"><?php the_title(); ?></h1>
			</header>
		<?php endif; ?>

		<div class="<?php echo $cl_is_woo_endpoint ? 'woo-endpoint' : 'prose'; ?>">
			<?php
			while ( have_posts() ) :
				the_post();
				the_content();
			endwhile;
			?>
		</div>
	</div>
</div>
<?php
get_footer();
