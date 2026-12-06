<?php
/**
 * Generic product section used by the home page.
 *
 * @param array $args id, eyebrow, title, lead, args (wc_get_products), link, bg.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_section = wp_parse_args(
	isset( $args ) ? $args : array(),
	array(
		'id'      => '',
		'eyebrow' => '',
		'title'   => '',
		'lead'    => '',
		'args'    => array(),
		'link'    => '',
		'bg'      => 'cream',
		'limit'   => 4,
	)
);

$cl_products = cl_products(
	array_merge(
		array(
			'limit'   => (int) $cl_section['limit'],
			'orderby' => 'date',
			'order'   => 'DESC',
		),
		(array) $cl_section['args']
	)
);

if ( ! $cl_products ) {
	return;
}
?>
<section class="section section--<?php echo esc_attr( $cl_section['bg'] ); ?>"<?php echo $cl_section['id'] ? ' id="' . esc_attr( $cl_section['id'] ) . '"' : ''; ?>>
	<div class="shell">
		<?php
		cl_section_heading(
			array(
				'eyebrow'    => $cl_section['eyebrow'],
				'title'      => $cl_section['title'],
				'lead'       => $cl_section['lead'],
				'link_label' => $cl_section['link'] ? __( 'مشاهده همه', 'coffee-lebas' ) : '',
				'link_url'   => $cl_section['link'],
			)
		);

		cl_product_grid( $cl_products );
		?>
	</div>
</section>
