<?php
/**
 * Site footer.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_columns = array(
	'footer-shop'  => array(
		'title' => __( 'فروشگاه', 'coffee-lebas' ),
		'links' => array(
			array( __( 'همه محصولات', 'coffee-lebas' ), cl_shop_url() ),
			array( __( 'جدیدترین‌ها', 'coffee-lebas' ), add_query_arg( 'orderby', 'date', cl_shop_url() ) ),
			array( __( 'پرفروش‌ترین‌ها', 'coffee-lebas' ), add_query_arg( 'orderby', 'popularity', cl_shop_url() ) ),
			array( __( 'تخفیف‌ها', 'coffee-lebas' ), add_query_arg( 'on_sale', '1', cl_shop_url() ) ),
			array( __( 'علاقه‌مندی‌های من', 'coffee-lebas' ), cl_wishlist_url() ),
		),
	),
	'footer-help'  => array(
		'title' => __( 'راهنمای خرید', 'coffee-lebas' ),
		'links' => array(
			array( __( 'راهنمای سایزبندی', 'coffee-lebas' ), home_url( '/size-guide/' ) ),
			array( __( 'روش‌های ارسال', 'coffee-lebas' ), home_url( '/shipping/' ) ),
			array( __( 'پیگیری سفارش', 'coffee-lebas' ), home_url( '/track-order/' ) ),
			array( __( 'قوانین و مقررات', 'coffee-lebas' ), home_url( '/terms/' ) ),
		),
	),
	'footer-brand' => array(
		'title' => __( 'کافه لباس', 'coffee-lebas' ),
		'links' => array(
			array( __( 'درباره ما', 'coffee-lebas' ), home_url( '/about/' ) ),
			array( __( 'تماس با ما', 'coffee-lebas' ), home_url( '/contact/' ) ),
			array( __( 'حساب کاربری', 'coffee-lebas' ), function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/' ) ),
			array( __( 'سبد خرید', 'coffee-lebas' ), function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/' ) ),
		),
	),
);

$cl_socials = array(
	array( 'instagram', __( 'اینستاگرام', 'coffee-lebas' ), get_theme_mod( 'cl_social_instagram', 'https://instagram.com/' ) ),
	array( 'telegram', __( 'تلگرام', 'coffee-lebas' ), get_theme_mod( 'cl_social_telegram', 'https://telegram.org/' ) ),
	array( 'whatsapp', __( 'واتساپ', 'coffee-lebas' ), get_theme_mod( 'cl_social_whatsapp', 'https://wa.me/989123456789' ) ),
	array( 'pinterest', __( 'پینترست', 'coffee-lebas' ), get_theme_mod( 'cl_social_pinterest', 'https://pinterest.com/' ) ),
);

$cl_phone   = get_theme_mod( 'cl_contact_phone', '۰۲۱-۹۱۰۰۱۲۳۴' );
$cl_email   = get_theme_mod( 'cl_contact_email', 'hello@coffeelebas.ir' );
$cl_address = get_theme_mod( 'cl_contact_address', 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۲۴، طبقه دوم' );
$cl_hours   = get_theme_mod( 'cl_contact_hours', 'شنبه تا پنجشنبه، ۱۰:۰۰ تا ۱۹:۰۰' );

$cl_badges = array(
	'cl_badge_enamad'    => __( 'نماد اعتماد الکترونیکی', 'coffee-lebas' ),
	'cl_badge_samandehi' => __( 'نماد ساماندهی', 'coffee-lebas' ),
	'cl_badge_secure'    => __( 'پرداخت امن', 'coffee-lebas' ),
);

$cl_visible_badges = array();
foreach ( $cl_badges as $cl_badge_key => $cl_badge_label ) {
	$cl_badge_id = (int) get_theme_mod( $cl_badge_key, 0 );
	if ( $cl_badge_id ) {
		$cl_visible_badges[ $cl_badge_id ] = $cl_badge_label;
	}
}

$cl_enamad = cl_enamad_markup();
?>
<footer class="site-footer">
	<div class="shell site-footer__top">
		<div class="site-footer__brand">
			<a class="site-footer__wordmark" href="<?php echo esc_url( home_url( '/' ) ); ?>">COFFEE LEBAS</a>
			<p class="site-footer__desc">
				<?php esc_html_e( 'کافه لباس، کالکشنی منتخب از پوشاک زنانه با پارچه‌های باکیفیت و برش‌های مینیمال؛ برای زنانی که استایل خود را امضای شخصی می‌دانند.', 'coffee-lebas' ); ?>
			</p>

			<div class="site-footer__newsletter">
				<span class="site-footer__label"><?php esc_html_e( 'عضویت در خبرنامه', 'coffee-lebas' ); ?></span>
				<?php cl_newsletter_form( 'footer' ); ?>
			</div>

			<div class="site-footer__social">
				<?php foreach ( $cl_socials as $cl_social ) : ?>
					<a href="<?php echo esc_url( $cl_social[2] ); ?>" target="_blank" rel="noopener noreferrer" aria-label="<?php echo esc_attr( $cl_social[1] ); ?>" title="<?php echo esc_attr( $cl_social[1] ); ?>">
						<?php cl_icon( $cl_social[0], 18 ); ?>
					</a>
				<?php endforeach; ?>
			</div>
		</div>

		<?php foreach ( $cl_columns as $cl_location => $cl_column ) : ?>
			<nav class="site-footer__col" aria-label="<?php echo esc_attr( $cl_column['title'] ); ?>">
				<h3 class="site-footer__col-title"><?php echo esc_html( $cl_column['title'] ); ?></h3>
				<ul>
					<?php if ( has_nav_menu( $cl_location ) ) : ?>
						<?php
						$cl_items = wp_get_nav_menu_items( get_nav_menu_locations()[ $cl_location ] );
						foreach ( (array) $cl_items as $cl_item ) :
							?>
							<li><a href="<?php echo esc_url( $cl_item->url ); ?>"><?php echo esc_html( $cl_item->title ); ?></a></li>
						<?php endforeach; ?>
					<?php else : ?>
						<?php foreach ( $cl_column['links'] as $cl_link ) : ?>
							<li><a href="<?php echo esc_url( $cl_link[1] ); ?>"><?php echo esc_html( $cl_link[0] ); ?></a></li>
						<?php endforeach; ?>
					<?php endif; ?>
				</ul>
			</nav>
		<?php endforeach; ?>

		<div class="site-footer__col site-footer__contact">
			<h3 class="site-footer__col-title"><?php esc_html_e( 'تماس با ما', 'coffee-lebas' ); ?></h3>
			<p><?php echo esc_html( $cl_address ); ?></p>
			<a href="tel:<?php echo esc_attr( preg_replace( '/[^\d+]/', '', $cl_phone ) ); ?>" class="site-footer__phone"><?php echo esc_html( $cl_phone ); ?></a>
			<a href="mailto:<?php echo esc_attr( $cl_email ); ?>"><?php echo esc_html( $cl_email ); ?></a>
			<p class="site-footer__hours"><?php echo esc_html( $cl_hours ); ?></p>
		</div>
	</div>

	<div class="shell site-footer__bottom">
		<?php if ( $cl_visible_badges || $cl_enamad ) : ?>
			<div class="site-footer__trust">
				<?php if ( $cl_visible_badges ) : ?>
					<div class="site-footer__badges" aria-label="<?php esc_attr_e( 'نمادهای اعتماد', 'coffee-lebas' ); ?>">
						<?php foreach ( $cl_visible_badges as $cl_badge_id => $cl_badge_label ) : ?>
							<span class="trust-badge" title="<?php echo esc_attr( $cl_badge_label ); ?>">
								<?php echo wp_get_attachment_image( $cl_badge_id, 'thumbnail', false, array( 'alt' => $cl_badge_label, 'loading' => 'lazy' ) ); ?>
							</span>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>

				<?php echo $cl_enamad; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- sanitised in cl_enamad_markup(). ?>
			</div>
		<?php endif; ?>

		<p class="site-footer__copy">
			<?php
			printf(
				/* translators: %s: year */
				esc_html__( '© %s کافه لباس — تمامی حقوق محفوظ است.', 'coffee-lebas' ),
				esc_html( cl_fa_digits( wp_date( 'Y' ) ) )
			);
			?>
		</p>
		<p class="site-footer__note">
			<a href="<?php echo esc_url( home_url( '/terms/' ) ); ?>"><?php esc_html_e( 'قوانین و مقررات', 'coffee-lebas' ); ?></a>
			<span aria-hidden="true">·</span>
			<a href="<?php echo esc_url( home_url( '/terms/' ) ); ?>"><?php esc_html_e( 'حریم خصوصی', 'coffee-lebas' ); ?></a>
		</p>
	</div>
</footer>
