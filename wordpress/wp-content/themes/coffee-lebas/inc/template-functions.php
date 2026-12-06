<?php
/**
 * Template helpers — the PHP equivalent of the design's UI primitives.
 *
 * Everything here renders the exact class names the approved stylesheet expects
 * (.product-card, .section-head, .breadcrumbs, .smart-image, …) so the ported
 * CSS applies unchanged.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Latin digits to Persian digits.
 *
 * @param string|int $value Value.
 * @return string
 */
function cl_fa_digits( $value ) {
	$latin = array( '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' );
	$fa    = array( '۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹' );

	return str_replace( $latin, $fa, (string) $value );
}

/**
 * Currency label. Kept in one place so a currency switch is a one-line change.
 *
 * @return string
 */
function cl_currency() {
	return apply_filters( 'cl_currency_label', 'تومان' );
}

/**
 * Format an amount the way the design does: 1280000 → «۱٫۲۸۰٫۰۰۰».
 *
 * @param float|string $amount Amount.
 * @return string
 */
function cl_price( $amount ) {
	$amount = (float) $amount;
	$text   = number_format( $amount, 0, '.', '٫' );

	return cl_fa_digits( $text );
}

/**
 * Amount with the currency suffix.
 *
 * @param float|string $amount Amount.
 * @return string
 */
function cl_price_text( $amount ) {
	return cl_price( $amount ) . ' ' . cl_currency();
}

/**
 * Free-shipping threshold used by the cart progress bar.
 *
 * @return int
 */
function cl_free_shipping_threshold() {
	return (int) apply_filters( 'cl_free_shipping_threshold', 4000000 );
}

/**
 * Shop archive URL.
 *
 * @return string
 */
function cl_shop_url() {
	if ( function_exists( 'wc_get_page_id' ) ) {
		$id = wc_get_page_id( 'shop' );
		if ( $id > 0 ) {
			return get_permalink( $id );
		}
	}

	return home_url( '/shop/' );
}

/**
 * Wishlist page URL (the page using the «علاقه‌مندی‌ها» template), if it exists.
 *
 * @return string
 */
function cl_wishlist_url() {
	$pages = get_pages(
		array(
			'meta_key'   => '_wp_page_template',
			'meta_value' => 'page-templates/wishlist.php',
			'number'     => 1,
		)
	);

	if ( $pages ) {
		return get_permalink( $pages[0]->ID );
	}

	return home_url( '/wishlist/' );
}

/**
 * Announcement bar messages — filterable, defaults mirror the approved design.
 *
 * @return array
 */
function cl_announcement() {
	$defaults = array(
		sprintf(
			/* translators: %s: formatted amount */
			__( 'ارسال رایگان برای خرید نقدی بالای %s تومان', 'coffee-lebas' ),
			cl_price( cl_free_shipping_threshold() )
		),
		__( '۱۰٪ تخفیف اولین خرید با کد COFFEE10', 'coffee-lebas' ),
		__( 'ارسال امن و بسته‌بندی هدیه در تمام سفارش‌ها', 'coffee-lebas' ),
	);

	// Customizer › نوار اطلاعیه: one message per line; empty keeps the defaults.
	$custom = (string) get_theme_mod( 'cl_announcement_text', '' );
	$lines  = array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', $custom ) ) );

	return apply_filters( 'cl_announcement_messages', $lines ? array_values( $lines ) : $defaults );
}

/**
 * Placeholder artwork for products/categories that have no image yet.
 *
 * @return string
 */
function cl_placeholder_url() {
	return CL_URI . '/assets/images/placeholder.svg';
}

/**
 * Image inside the design's media frame (the .smart-image component).
 *
 * @param int   $attachment_id Attachment ID (0 → placeholder).
 * @param array $args          size, ratio, class, sizes, eager.
 */
function cl_media_frame( $attachment_id, $args = array() ) {
	$args = wp_parse_args(
		$args,
		array(
			'size'  => 'cl-card',
			'ratio' => '3 / 4',
			'class' => '',
			'sizes' => '(max-width: 720px) 50vw, 25vw',
			'eager' => false,
			'alt'   => '',
		)
	);

	printf(
		'<div class="smart-image is-loaded %s" style="aspect-ratio:%s">',
		esc_attr( $args['class'] ),
		esc_attr( $args['ratio'] )
	);

	if ( $attachment_id ) {
		echo wp_get_attachment_image( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			$attachment_id,
			$args['size'],
			false,
			array(
				'sizes'   => $args['sizes'],
				'loading' => $args['eager'] ? 'eager' : 'lazy',
				'alt'     => $args['alt'],
			)
		);
	} else {
		printf(
			'<img src="%s" alt="%s" loading="%s" />',
			esc_url( cl_placeholder_url() ),
			esc_attr( $args['alt'] ),
			$args['eager'] ? 'eager' : 'lazy'
		);
	}

	echo '</div>';
}

/**
 * Swatch hex for a pa_color term: term meta first, then a neutral fallback.
 *
 * @param WP_Term $term Colour term.
 * @return string
 */
function cl_color_hex( $term ) {
	$hex = get_term_meta( $term->term_id, 'color_hex', true );
	if ( $hex ) {
		return $hex;
	}

	$map = array(
		'black'  => '#252323',
		'cream'  => '#f7f1eb',
		'rose'   => '#d8a9a8',
		'beige'  => '#e3d4c5',
		'taupe'  => '#9b8278',
		'brown'  => '#6b4f42',
		'green'  => '#5d6b52',
		'blue'   => '#4a5d72',
		'white'  => '#ffffff',
		'red'    => '#9c3d3d',
		'navy'   => '#2b3a4a',
		'gray'   => '#8d8781',
		'grey'   => '#8d8781',
		'pink'   => '#d8a9a8',
	);

	$slug = strtolower( $term->slug );
	foreach ( $map as $key => $value ) {
		if ( false !== strpos( $slug, $key ) ) {
			return $value;
		}
	}

	return '#c9b6ad';
}

/**
 * Colour terms of a product, ordered, as slug/name/hex triples.
 *
 * @param WC_Product $product Product.
 * @return array
 */
function cl_product_colors( $product ) {
	if ( ! $product || ! taxonomy_exists( 'pa_color' ) ) {
		return array();
	}

	$terms = wc_get_product_terms( $product->get_id(), 'pa_color', array( 'fields' => 'all' ) );
	if ( ! $terms || is_wp_error( $terms ) ) {
		return array();
	}

	$colors = array();
	foreach ( $terms as $term ) {
		$colors[] = array(
			'slug' => $term->slug,
			'name' => $term->name,
			'hex'  => cl_color_hex( $term ),
		);
	}

	return $colors;
}

/**
 * Discount percentage for a product (0 when not on sale).
 *
 * @param WC_Product $product Product.
 * @return int
 */
function cl_discount_percent( $product ) {
	if ( ! $product || ! $product->is_on_sale() ) {
		return 0;
	}

	$regular = (float) $product->get_regular_price();
	$sale    = (float) $product->get_price();

	if ( $product->is_type( 'variable' ) ) {
		$regular = (float) $product->get_variation_regular_price( 'min', true );
		$sale    = (float) $product->get_variation_price( 'min', true );
	}

	if ( $regular <= 0 || $sale <= 0 || $sale >= $regular ) {
		return 0;
	}

	return (int) round( ( ( $regular - $sale ) / $regular ) * 100 );
}

/**
 * Product card markup — the archive template used on the home page and shop.
 *
 * @param WC_Product $product Product.
 * @param array      $args    show_category.
 */
function cl_product_card( $product, $args = array() ) {
	if ( ! $product instanceof WC_Product ) {
		return;
	}

	$args = wp_parse_args(
		$args,
		array(
			'show_category' => true,
		)
	);

	$id       = $product->get_id();
	$link     = get_permalink( $id );
	$discount = cl_discount_percent( $product );
	$colors   = cl_product_colors( $product );
	$in_stock = $product->is_in_stock();
	$hover_id = 0;

	$gallery = $product->get_gallery_image_ids();
	if ( $gallery ) {
		$hover_id = (int) $gallery[0];
	}
	if ( ! $hover_id ) {
		$hover_id = (int) $product->get_image_id();
	}

	$category_label = '';
	$terms          = get_the_terms( $id, 'product_cat' );
	if ( $terms && ! is_wp_error( $terms ) ) {
		$category_label = $terms[0]->name;
	}

	$is_favorite = function_exists( 'cl_is_wishlisted' ) && cl_is_wishlisted( $id );

	echo '<article class="product-card">';
	echo '<div class="product-card__media">';

	printf(
		'<a href="%s" class="product-card__link" aria-label="%s">',
		esc_url( $link ),
		esc_attr( $product->get_name() )
	);
	cl_media_frame(
		(int) $product->get_image_id(),
		array(
			'ratio' => '3 / 4',
			'class' => 'product-card__img product-card__img--front',
			'alt'   => $product->get_name(),
		)
	);
	cl_media_frame(
		$hover_id,
		array(
			'ratio' => '3 / 4',
			'class' => 'product-card__img product-card__img--hover',
			'alt'   => $product->get_name(),
		)
	);
	echo '</a>';

	if ( $discount > 0 ) {
		printf(
			'<span class="product-card__badge">%s</span>',
			esc_html( cl_fa_digits( $discount ) . '٪' )
		);
	}

	if ( ! $in_stock ) {
		printf( '<span class="product-card__soldout">%s</span>', esc_html__( 'ناموجود', 'coffee-lebas' ) );
	}

	printf(
		'<button type="button" class="product-card__fav%s" aria-pressed="%s" aria-label="%s" data-wishlist="%d">%s</button>',
		$is_favorite ? ' is-active' : '',
		$is_favorite ? 'true' : 'false',
		esc_attr(
			$is_favorite
				/* translators: %s: product name */
				? sprintf( __( 'حذف %s از علاقه‌مندی‌ها', 'coffee-lebas' ), $product->get_name() )
				/* translators: %s: product name */
				: sprintf( __( 'افزودن %s به علاقه‌مندی‌ها', 'coffee-lebas' ), $product->get_name() )
		),
		$id,
		cl_icon_html( 'heart', 17, $is_favorite ) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	);

	printf(
		'<div class="product-card__hover-cta"><a href="%s">%s%s</a></div>',
		esc_url( $link ),
		esc_html__( 'مشاهده محصول', 'coffee-lebas' ),
		cl_icon_html( 'arrow', 15 ) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	);

	echo '</div>'; // .product-card__media
	echo '<div class="product-card__body">';

	if ( $args['show_category'] && $category_label ) {
		printf( '<span class="product-card__cat">%s</span>', esc_html( $category_label ) );
	}

	printf(
		'<h3 class="product-card__name"><a href="%s">%s</a></h3>',
		esc_url( $link ),
		esc_html( $product->get_name() )
	);

	echo '<div class="product-card__price">';
	printf(
		'<span class="price"><span class="price__now">%s</span><span class="price__unit">%s</span></span>',
		esc_html( cl_price( $product->get_price() ) ),
		esc_html( cl_currency() )
	);
	if ( $product->is_on_sale() ) {
		$regular = $product->is_type( 'variable' )
			? $product->get_variation_regular_price( 'min', true )
			: $product->get_regular_price();
		printf( '<span class="price__was">%s</span>', esc_html( cl_price( $regular ) ) );
	}
	echo '</div>';

	if ( $colors ) {
		echo '<div class="product-card__colors" aria-label="' . esc_attr__( 'رنگ‌های موجود', 'coffee-lebas' ) . '">';
		foreach ( array_slice( $colors, 0, 4 ) as $color ) {
			printf(
				'<span class="swatch" style="background:%s" title="%s"></span>',
				esc_attr( $color['hex'] ),
				esc_attr( $color['name'] )
			);
		}
		if ( count( $colors ) > 4 ) {
			printf(
				'<span class="product-card__colors-more">+%s</span>',
				esc_html( cl_fa_digits( count( $colors ) - 4 ) )
			);
		}
		echo '</div>';
	}

	echo '</div>'; // .product-card__body
	echo '</article>';
}

/**
 * Section heading block.
 *
 * @param array $args eyebrow, title, lead, link_label, link_url, align.
 */
function cl_section_heading( $args = array() ) {
	$args = wp_parse_args(
		$args,
		array(
			'eyebrow'    => '',
			'title'      => '',
			'lead'       => '',
			'link_label' => '',
			'link_url'   => '',
			'align'      => 'between',
		)
	);

	printf( '<div class="section-head section-head--%s">', esc_attr( $args['align'] ) );
	echo '<div class="section-head__text">';
	if ( $args['eyebrow'] ) {
		printf( '<span class="eyebrow">%s</span>', esc_html( $args['eyebrow'] ) );
	}
	if ( $args['title'] ) {
		printf( '<h2 class="section-title">%s</h2>', esc_html( $args['title'] ) );
	}
	if ( $args['lead'] ) {
		printf( '<p class="section-lead">%s</p>', esc_html( $args['lead'] ) );
	}
	echo '</div>';

	if ( $args['link_label'] && $args['link_url'] ) {
		printf(
			'<a class="section-head__link" href="%s">%s%s</a>',
			esc_url( $args['link_url'] ),
			esc_html( $args['link_label'] ),
			cl_icon_html( 'arrow', 15 ) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		);
	}

	echo '</div>';
}

/**
 * Reveal wrapper opening tag (the .reveal component drives the scroll rhythm).
 *
 * @param int    $delay Delay in ms.
 * @param string $class Extra class.
 * @return string
 */
function cl_reveal_open( $delay = 0, $class = '' ) {
	return sprintf(
		'<div class="reveal %s" style="--reveal-delay:%dms">',
		esc_attr( $class ),
		(int) $delay
	);
}

/**
 * Breadcrumbs matching the design markup.
 *
 * @param array $items Optional explicit crumbs: label, url.
 */
function cl_breadcrumbs( $items = array() ) {
	if ( ! $items ) {
		$items = array();

		$cl_in_shop_context = function_exists( 'is_woocommerce' )
			&& ( is_woocommerce() || is_cart() || is_checkout() );

		if ( $cl_in_shop_context && ! is_front_page() ) {
			$items[] = array(
				'label' => __( 'فروشگاه', 'coffee-lebas' ),
				'url'   => cl_shop_url(),
			);
		}

		if ( function_exists( 'is_product' ) && is_product() ) {
			$terms = get_the_terms( get_the_ID(), 'product_cat' );
			if ( $terms && ! is_wp_error( $terms ) ) {
				$items[] = array(
					'label' => $terms[0]->name,
					'url'   => get_term_link( $terms[0] ),
				);
			}
			$items[] = array( 'label' => get_the_title() );
		} elseif ( function_exists( 'is_product_taxonomy' ) && is_product_taxonomy() ) {
			$items[] = array( 'label' => single_term_title( '', false ) );
		} elseif ( is_page() ) {
			$items[] = array( 'label' => get_the_title() );
		} elseif ( is_search() ) {
			$items[] = array( 'label' => get_search_query() );
		} elseif ( is_archive() && ! ( function_exists( 'is_shop' ) && is_shop() ) ) {
			// get_the_archive_title() returns markup and an "Archives:" prefix.
			$items[] = array( 'label' => wp_strip_all_tags( get_the_archive_title() ) );
		}
	}

	echo '<nav class="breadcrumbs" aria-label="' . esc_attr__( 'مسیر صفحه', 'coffee-lebas' ) . '"><ol>';
	printf(
		'<li><a href="%s">%s</a></li>',
		esc_url( home_url( '/' ) ),
		esc_html__( 'خانه', 'coffee-lebas' )
	);

	foreach ( $items as $item ) {
		echo '<li><span aria-hidden="true">/</span>';
		if ( ! empty( $item['url'] ) ) {
			printf( '<a href="%s">%s</a>', esc_url( $item['url'] ), esc_html( $item['label'] ) );
		} else {
			printf( '<span>%s</span>', esc_html( $item['label'] ) );
		}
		echo '</li>';
	}

	echo '</ol></nav>';
}

/**
 * Sort options exposed in the shop toolbar (values map to WooCommerce orderby).
 *
 * @return array
 */
function cl_sort_options() {
	return apply_filters(
		'cl_sort_options',
		array(
			'date'       => __( 'جدیدترین', 'coffee-lebas' ),
			'popularity' => __( 'پرفروش‌ترین', 'coffee-lebas' ),
			'price'      => __( 'قیمت: کم به زیاد', 'coffee-lebas' ),
			'price-desc' => __( 'قیمت: زیاد به کم', 'coffee-lebas' ),
			'discount'   => __( 'بیشترین تخفیف', 'coffee-lebas' ),
			'featured'   => __( 'منتخب کافه لباس', 'coffee-lebas' ),
		)
	);
}

/**
 * Current sort key from the query string.
 *
 * @return string
 */
function cl_current_sort() {
	$orderby = isset( $_GET['orderby'] ) ? sanitize_key( wp_unslash( $_GET['orderby'] ) ) : 'date'; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$options = cl_sort_options();

	return isset( $options[ $orderby ] ) ? $orderby : 'date';
}

/**
 * Product price bounds for the range slider.
 *
 * @return array{min:int,max:int}
 */
function cl_price_bounds() {
	global $wpdb;

	$row = $wpdb->get_row(
		"SELECT MIN( CAST( pm.meta_value AS DECIMAL( 18, 2 ) ) ) AS min_price,
		        MAX( CAST( pm.meta_value AS DECIMAL( 18, 2 ) ) ) AS max_price
		   FROM {$wpdb->postmeta} pm
		   INNER JOIN {$wpdb->posts} p ON p.ID = pm.post_id
		  WHERE pm.meta_key = '_price'
		    AND pm.meta_value <> ''
		    AND p.post_status = 'publish'
		    AND p.post_type = 'product'"
	); // phpcs:ignore WordPress.DB.DirectDatabaseQuery

	$min = $row && null !== $row->min_price ? (int) floor( (float) $row->min_price ) : 0;
	$max = $row && null !== $row->max_price ? (int) ceil( (float) $row->max_price ) : 5000000;

	$step = 50000;
	$min  = (int) ( floor( $min / $step ) * $step );
	$max  = (int) ( ceil( $max / $step ) * $step );

	if ( $max <= $min ) {
		$max = $min + $step * 20;
	}

	return array(
		'min' => $min,
		'max' => $max,
	);
}

/**
 * Whitelisted GET values of the shop filters, used to preserve the current
 * selection inside the sort and search forms.
 *
 * @param array $exclude Keys to skip.
 * @return array
 */
function cl_filter_params( $exclude = array() ) {
	$keys   = array( 's', 'post_type', 'product_cat', 'pa_color', 'pa_size', 'min_price', 'max_price', 'on_sale', 'orderby' );
	$params = array();

	foreach ( $keys as $key ) {
		if ( in_array( $key, $exclude, true ) ) {
			continue;
		}

		if ( isset( $_GET[ $key ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$value = wp_unslash( $_GET[ $key ] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended

			if ( is_array( $value ) ) {
				$value = implode( ',', array_map( 'sanitize_title', $value ) );
			} else {
				$value = sanitize_text_field( $value );
			}

			$params[ $key ] = $value;
		}
	}

	if ( ! in_array( 'product_cat', $exclude, true ) ) {
		$archive = cl_archive_categories();

		if ( $archive ) {
			$current               = empty( $params['product_cat'] ) ? array() : explode( ',', $params['product_cat'] );
			$params['product_cat'] = implode( ',', array_unique( array_merge( $archive, $current ) ) );
		}
	}

	return $params;
}

/**
 * Hidden inputs that keep the current filters alive across a GET form.
 *
 * @param array $exclude Keys to skip.
 */
function cl_hidden_filter_inputs( $exclude = array() ) {
	foreach ( cl_filter_params( $exclude ) as $cl_key => $cl_value ) {
		if ( 'product_cat' === $cl_key || 'pa_color' === $cl_key || 'pa_size' === $cl_key ) {
			foreach ( explode( ',', $cl_value ) as $cl_single ) {
				if ( '' !== $cl_single ) {
					printf(
						'<input type="hidden" name="%s[]" value="%s" />',
						esc_attr( $cl_key ),
						esc_attr( $cl_single )
					);
				}
			}
			continue;
		}

		printf(
			'<input type="hidden" name="%s" value="%s" />',
			esc_attr( $cl_key ),
			esc_attr( $cl_value )
		);
	}
}

/**
 * Product category of the archive currently being viewed, as a slug list.
 *
 * A category archive is already a category filter, so the panel, the chips and
 * the sort/search forms have to carry it — otherwise changing the sort order or
 * applying another filter silently drops the visitor out of the category.
 *
 * @return string[]
 */
function cl_archive_categories() {
	if ( ! function_exists( 'is_product_category' ) || ! is_product_category() ) {
		return array();
	}

	$term = get_queried_object();

	return $term instanceof WP_Term ? array( $term->slug ) : array();
}

/**
 * Selected values of a multi-value filter — accepts ?pa_color=a,b and the
 * array form the filter form submits (pa_color[]=a).
 *
 * @param string $key GET key.
 * @return string[]
 */
function cl_filter_list( $key ) {
	$values = array();

	if ( ! empty( $_GET[ $key ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$raw    = wp_unslash( $_GET[ $key ] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$raw    = is_array( $raw ) ? $raw : explode( ',', (string) $raw );
		$values = array_values( array_filter( array_map( 'sanitize_title', $raw ) ) );
	}

	if ( 'product_cat' === $key ) {
		$values = array_values( array_unique( array_merge( cl_archive_categories(), $values ) ) );
	}

	return $values;
}

/**
 * URL that toggles one value of a multi-value filter.
 *
 * @param string $key   GET key.
 * @param string $value Value to toggle.
 * @return string
 */
function cl_filter_toggle_url( $key, $value ) {
	$current = cl_filter_list( $key );

	if ( in_array( $value, $current, true ) ) {
		$current = array_values( array_diff( $current, array( $value ) ) );
	} else {
		$current[] = $value;
	}

	$params = cl_filter_params();
	unset( $params[ $key ] );

	if ( $current ) {
		$params[ $key ] = implode( ',', $current );
	}

	return add_query_arg( $params, cl_shop_url() );
}

/**
 * Products in a category (including children), used for the filter counts.
 *
 * @param string $slug Category slug.
 * @return int
 */
function cl_category_count( $slug ) {
	$term = get_term_by( 'slug', $slug, 'product_cat' );
	if ( ! $term || is_wp_error( $term ) ) {
		return 0;
	}

	return (int) $term->count;
}

/**
 * Editorial image from the Customizer (Appearance → Customize → «تصاویر بخش‌ها»).
 *
 * @param string $key  Image key, e.g. collection-new.
 * @param array  $args Passed to cl_media_frame().
 */
function cl_editorial_image( $key, $args = array() ) {
	$attachment_id = (int) get_theme_mod( 'cl_image_' . $key, 0 );

	$args = wp_parse_args(
		$args,
		array(
			'size'  => 'cl-editorial',
			'ratio' => '4 / 5',
			'sizes' => '(max-width: 900px) 100vw, 55vw',
			'alt'   => '',
		)
	);

	cl_media_frame( $attachment_id, $args );
}

/**
 * Hero media paths. Filterable so a child theme can swap the film.
 *
 * @return array
 */
function cl_hero_sources() {
	return apply_filters(
		'cl_hero_sources',
		array(
			'desktop' => CL_URI . '/assets/videos/hero-scrub.mp4',
			'mobile'  => CL_URI . '/assets/videos/hero-scrub-mobile.mp4',
			'poster'  => CL_URI . '/assets/videos/hero-poster.jpg',
		)
	);
}

/**
 * Hero copy, editable from Appearance → Customize → «بخش هیرو».
 *
 * @param string $key Field key.
 * @return string
 */
function cl_hero_field( $key ) {
	$defaults = array(
		'eyebrow'  => 'Autumn — Winter 2026',
		'title'    => 'استایل جدیدت را کشف کن',
		'lead'     => 'جدیدترین ترندهای دنیای مد، انتخابی برای زیبایی و اعتمادبه‌نفس تو',
		'cta'      => 'مشاهده کالکشن',
		'cta_url'  => '',
		'link'     => 'داستان کافه لباس',
		'link_url' => '',
	);

	$value = get_theme_mod( 'cl_hero_' . $key, isset( $defaults[ $key ] ) ? $defaults[ $key ] : '' );

	if ( 'cta_url' === $key && ! $value ) {
		$value = cl_shop_url();
	}

	if ( 'link_url' === $key && ! $value ) {
		$about = get_page_by_path( 'about' );
		$value = $about ? get_permalink( $about ) : home_url( '/' );
	}

	return $value;
}

/**
 * Default primary navigation, used until a menu is assigned to «منوی اصلی».
 *
 * @return array
 */
function cl_default_menu() {
	return apply_filters(
		'cl_default_menu',
		array(
			array(
				'label' => __( 'صفحه اصلی', 'coffee-lebas' ),
				'url'   => home_url( '/' ),
			),
			array(
				'label' => __( 'فروشگاه', 'coffee-lebas' ),
				'url'   => cl_shop_url(),
			),
			array(
				'label' => __( 'جدیدترین‌ها', 'coffee-lebas' ),
				'url'   => add_query_arg( 'orderby', 'date', cl_shop_url() ),
			),
			array(
				'label' => __( 'تخفیف‌ها', 'coffee-lebas' ),
				'url'   => add_query_arg( 'on_sale', '1', cl_shop_url() ),
			),
			array(
				'label' => __( 'درباره ما', 'coffee-lebas' ),
				'url'   => home_url( '/about/' ),
			),
			array(
				'label' => __( 'تماس با ما', 'coffee-lebas' ),
				'url'   => home_url( '/contact/' ),
			),
		)
	);
}

/**
 * Primary menu entries as a flat label/url list — from the assigned menu when
 * one exists, otherwise the design's defaults. Used by both the desktop nav and
 * the mobile drawer so they can never drift apart.
 *
 * @return array
 */
function cl_menu_links() {
	if ( ! has_nav_menu( 'primary' ) ) {
		return cl_default_menu();
	}

	$items = wp_get_nav_menu_items( get_nav_menu_locations()['primary'] );
	if ( ! $items ) {
		return cl_default_menu();
	}

	$links = array();
	foreach ( $items as $item ) {
		if ( ! empty( $item->menu_item_parent ) ) {
			continue; // Top level only; the design has a single row.
		}

		$links[] = array(
			'label'   => $item->title,
			'url'     => $item->url,
			'current' => (int) $item->object_id === (int) get_queried_object_id() && 'post_type' === $item->type,
		);
	}

	return $links;
}

/**
 * Primary navigation: the assigned menu, or the design's default links.
 */
function cl_primary_nav() {
	echo '<nav class="main-nav" aria-label="' . esc_attr__( 'منوی اصلی', 'coffee-lebas' ) . '">';

	foreach ( cl_menu_links() as $item ) {
		$active = ! empty( $item['current'] ) ? ' is-active' : '';
		printf(
			'<a class="main-nav__link%s" href="%s">%s</a>',
			esc_attr( $active ),
			esc_url( $item['url'] ),
			esc_html( $item['label'] )
		);
	}

	echo '</nav>';
}

/**
 * Cart item count (0 without WooCommerce).
 *
 * @return int
 */
function cl_cart_count() {
	if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
		return 0;
	}

	return (int) WC()->cart->get_cart_contents_count();
}

/**
 * Persian digits for a quantity, used across the UI.
 *
 * @param int $value Value.
 * @return string
 */
function cl_qty( $value ) {
	return cl_fa_digits( (int) $value );
}
