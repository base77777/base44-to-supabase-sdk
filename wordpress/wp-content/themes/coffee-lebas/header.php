<?php
/**
 * Document head and the site chrome that wraps every template.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<link rel="profile" href="https://gmpg.org/xfn/11" />
	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="skip-link" href="#main"><?php esc_html_e( 'رفتن به محتوای اصلی', 'coffee-lebas' ); ?></a>

<?php get_template_part( 'template-parts/header/announcement' ); ?>
<?php get_template_part( 'template-parts/header/site-header' ); ?>

<main id="main">
