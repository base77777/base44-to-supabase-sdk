<?php
/**
 * Enamad (نماد اعتماد الکترونیکی) trust seal.
 *
 * The seal is an official HTML snippet issued by the Enamad panel, so it is
 * stored as a theme mod and filtered through a strict allow-list: only the
 * <a> and <img> the official generator emits survive. Scripts, event handlers
 * and unknown attributes are dropped by wp_kses(), so nothing here is ever
 * executed as JavaScript and eval() is never involved.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * The official Enamad snippet, used as the initial value of the setting.
 *
 * The image points at the seal artwork uploaded to this site's media library
 * (wp-content/uploads), while the link still opens the official Enamad
 * verification page for the licence code.
 *
 * @return string
 */
function cl_enamad_default_embed() {
	return "<a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=9047092&Code=SXbHT2lSRqJKySjX1sib70FBXS2GWElh'><img referrerpolicy='origin' src='https://coffeelebas.ir/wp-content/uploads/2026/12/enad1stsr.png' alt='نماد اعتماد الکترونیکی' style='cursor:pointer' code='SXbHT2lSRqJKySjX1sib70FBXS2GWElh'></a>";
}

/**
 * Tags and attributes the seal is allowed to carry.
 *
 * @return array
 */
function cl_enamad_allowed_tags() {
	return array(
		'a'   => array(
			'href'           => true,
			'target'         => true,
			'rel'            => true,
			'referrerpolicy' => true,
			'title'          => true,
			'class'          => true,
			'style'          => true,
			'code'           => true,
		),
		'img' => array(
			'src'            => true,
			'alt'            => true,
			'title'          => true,
			'width'          => true,
			'height'         => true,
			'class'          => true,
			'style'          => true,
			'referrerpolicy' => true,
			'loading'        => true,
			'code'           => true,
		),
	);
}

/**
 * Sanitise the embed code: allow-list the markup and make sure every link
 * opens the verification page in a new tab.
 *
 * @param string $html Raw embed code.
 * @return string
 */
function cl_sanitize_enamad_embed( $html ) {
	// Drop active elements together with their content, so no leftover text
	// ("alert(1)") is printed when wp_kses() removes only the tag itself.
	$html = preg_replace( '#<(script|style|iframe|object|embed|form)\b[^>]*>.*?</\1\s*>#is', '', (string) $html );
	$html = wp_kses( (string) $html, cl_enamad_allowed_tags() );

	$html = preg_replace_callback(
		'/<a\b[^>]*>/i',
		static function ( $match ) {
			$tag = $match[0];
			$add = '';

			if ( false === stripos( $tag, 'target=' ) ) {
				$add .= ' target="_blank"';
			}
			if ( false === stripos( $tag, 'rel=' ) ) {
				$add .= ' rel="noopener"';
			}

			return $add ? '<a' . $add . substr( $tag, 2 ) : $tag;
		},
		$html
	);

	return trim( (string) $html );
}

/**
 * Allowed alignment values.
 *
 * @param string $value Submitted value.
 * @return string
 */
function cl_sanitize_enamad_align( $value ) {
	return in_array( $value, array( 'right', 'center', 'left' ), true ) ? $value : 'center';
}

/**
 * Whether the seal should be printed at all.
 *
 * @return bool
 */
function cl_enamad_is_enabled() {
	return wp_validate_boolean( get_theme_mod( 'cl_enamad_enabled', true ) );
}

/**
 * Sanitised embed markup, or an empty string when there is nothing to show.
 *
 * @return string
 */
function cl_enamad_html() {
	if ( ! cl_enamad_is_enabled() ) {
		return '';
	}

	$html = get_theme_mod( 'cl_enamad_embed', cl_enamad_default_embed() );

	// Re-filter on output: a filter or child theme may have written the mod.
	return cl_sanitize_enamad_embed( $html );
}

/**
 * Inline custom properties for the optional width/height settings.
 *
 * @return string
 */
function cl_enamad_size_style() {
	$width  = absint( get_theme_mod( 'cl_enamad_width', 0 ) );
	$height = absint( get_theme_mod( 'cl_enamad_height', 0 ) );
	$style  = '';

	if ( $width ) {
		$style .= '--cl-enamad-w:' . $width . 'px;';
	}
	if ( $height ) {
		$style .= '--cl-enamad-h:' . $height . 'px;';
	}

	return $style;
}

/**
 * Footer block for the seal, or an empty string when disabled/empty.
 *
 * @return string
 */
function cl_enamad_markup() {
	$html = cl_enamad_html();

	if ( '' === $html ) {
		return '';
	}

	$style = cl_enamad_size_style();

	return sprintf(
		'<div class="site-footer__enamad site-footer__enamad--%1$s"%2$s><div class="site-footer__enamad-seal">%3$s</div></div>',
		esc_attr( cl_sanitize_enamad_align( get_theme_mod( 'cl_enamad_align', 'center' ) ) ),
		$style ? ' style="' . esc_attr( $style ) . '"' : '',
		$html
	);
}
