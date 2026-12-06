<?php
/**
 * Front page — the approved home composition, driven by WooCommerce data.
 *
 * Sections hide themselves when the store has no products yet, so a fresh
 * install never shows an empty grid.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

get_header();

get_template_part( 'template-parts/hero/hero' );
get_template_part( 'template-parts/home/categories' );

get_template_part(
	'template-parts/home/product-section',
	null,
	array(
		'id'      => 'bestsellers',
		'eyebrow' => __( 'پرفروش‌ترین‌ها', 'coffee-lebas' ),
		'title'   => __( 'انتخاب مشتریان', 'coffee-lebas' ),
		'lead'    => __( 'قطعه‌هایی که بیشتر از همه انتخاب شده‌اند؛ امتحان‌شده و محبوب.', 'coffee-lebas' ),
		'args'    => array(
			'orderby' => 'popularity',
			'order'   => 'DESC',
		),
		'link'    => add_query_arg( 'orderby', 'popularity', cl_shop_url() ),
		'bg'      => 'cream',
	)
);

get_template_part( 'template-parts/home/banner-slider' );
get_template_part( 'template-parts/home/new-collection' );
get_template_part( 'template-parts/home/sale-banner' );

get_template_part(
	'template-parts/home/product-section',
	null,
	array(
		'id'      => 'editorial',
		'eyebrow' => __( 'محصولات منتخب', 'coffee-lebas' ),
		'title'   => __( 'انتخاب سردبیر', 'coffee-lebas' ),
		'lead'    => __( 'از میان کالکشن این فصل، قطعه‌هایی که بیشتر از همه دوست داشتیم.', 'coffee-lebas' ),
		'args'    => array( 'featured' => true ),
		'link'    => add_query_arg( 'orderby', 'featured', cl_shop_url() ),
		'bg'      => 'white',
	)
);

get_template_part( 'template-parts/home/about' );
get_template_part( 'template-parts/home/newsletter' );

get_footer();
