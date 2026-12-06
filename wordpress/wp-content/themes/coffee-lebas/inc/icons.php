<?php
/**
 * Inline SVG icon set — the exact paths used by the approved design.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Icon path markup.
 *
 * @param string $name Icon key.
 * @return string Inner SVG markup (already trusted, no user input).
 */
function cl_icon_paths( $name ) {
	$paths = array(
		'search'       => '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>',
		'user'         => '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
		'heart'        => '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
		'bag'          => '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
		'menu'         => '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
		'close'        => '<path d="m18 6-12 12"/><path d="m6 6 12 12"/>',
		'arrow'        => '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
		'chevron-down' => '<path d="m6 9 6 6 6-6"/>',
		'chevron-left' => '<path d="m15 18-6-6 6-6"/>',
		'trash'        => '<path d="M3 6h18"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
		'plus'         => '<path d="M12 5v14"/><path d="M5 12h14"/>',
		'minus'        => '<path d="M5 12h14"/>',
		'check'        => '<path d="M20 6 9 17l-5-5"/>',
		'filter'       => '<path d="M4 6h16"/><path d="M7 12h10"/><path d="M10 18h4"/>',
		'ruler'        => '<path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0L2.7 16.7a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z"/><path d="m7.5 10.5 2 2"/><path d="m10.5 7.5 2 2"/><path d="m13.5 4.5 2 2"/>',
		'truck'        => '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
		'shield'       => '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
		'refresh'      => '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
		'instagram'    => '<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
		'telegram'     => '<path d="M22 3 2.5 10.4l5.8 2 2.1 6.4 3.2-3.9 4.7 3.3z"/><path d="m8.3 12.4 8.4-6.1"/>',
		'whatsapp'     => '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.2-5.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.7 8.6c-.5 0-.9.4-.9 1 0 2.3 2.3 4.6 4.6 4.6.6 0 1-.4 1-.9v-1l-1.6-.6-.7.8c-.9-.4-1.6-1.1-2-2l.8-.7-.6-1.6z"/>',
		'pinterest'    => '<circle cx="12" cy="12" r="9.5"/><path d="M10 21c.8-1.6 1.4-3.4 1.7-4.6"/><path d="M9.6 14.2c-.5-1.6.4-4.4 2.4-4.4 1.4 0 2.2 1 2.2 2.3 0 1.7-1 3.6-2.4 3.6-.8 0-1.4-.6-1.2-1.4"/>',
	);

	return isset( $paths[ $name ] ) ? $paths[ $name ] : '';
}

/**
 * Print an inline SVG icon.
 *
 * @param string $name   Icon key.
 * @param int    $size   Pixel size.
 * @param bool   $filled Fill the shape (heart "active" state).
 * @param string $class  Extra class.
 */
function cl_icon( $name, $size = 20, $filled = false, $class = '' ) {
	$paths = cl_icon_paths( $name );
	if ( ! $paths ) {
		return;
	}

	printf(
		'<svg class="icon%s" width="%2$d" height="%2$d" viewBox="0 0 24 24" fill="%3$s" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">%4$s</svg>',
		$class ? ' ' . esc_attr( $class ) : '',
		(int) $size,
		$filled ? 'currentColor' : 'none',
		$paths // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static markup.
	);
}

/**
 * Icon as a string, for places that build markup in PHP strings.
 *
 * @param string $name   Icon key.
 * @param int    $size   Size.
 * @param bool   $filled Filled.
 * @return string
 */
function cl_icon_html( $name, $size = 20, $filled = false ) {
	ob_start();
	cl_icon( $name, $size, $filled );
	return (string) ob_get_clean();
}
