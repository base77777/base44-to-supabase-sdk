<?php
/**
 * Hero — scroll-scrubbed film.
 *
 * The film is never played. Scroll position drives video.currentTime through
 * assets/js/hero-scrub.js, exactly like the approved design. With reduced motion
 * the section falls back to a static frame with no scroll runway.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_hero   = cl_hero_sources();
$cl_title  = cl_hero_field( 'title' );
$cl_lead   = cl_hero_field( 'lead' );
$cl_eyebrow = cl_hero_field( 'eyebrow' );
$cl_cta    = cl_hero_field( 'cta' );
$cl_cta_url = cl_hero_field( 'cta_url' );
$cl_link   = cl_hero_field( 'link' );
$cl_link_url = cl_hero_field( 'link_url' );
?>
<section
	class="hero"
	data-hero
	data-desktop-src="<?php echo esc_url( $cl_hero['desktop'] ); ?>"
	data-mobile-src="<?php echo esc_url( $cl_hero['mobile'] ); ?>"
	data-poster="<?php echo esc_url( $cl_hero['poster'] ); ?>"
	aria-label="<?php echo esc_attr( $cl_title ); ?>"
>
	<div class="hero__stage" data-hero-stage>
		<div class="hero__media">
			<img class="hero__poster" src="<?php echo esc_url( $cl_hero['poster'] ); ?>" alt="<?php echo esc_attr( $cl_title ); ?>" fetchpriority="high" decoding="async" />

			<?php /* The source is assigned by JS so the wrong file is never downloaded. */ ?>
			<video
				class="hero__video"
				data-hero-video
				poster="<?php echo esc_url( $cl_hero['poster'] ); ?>"
				preload="auto"
				muted
				playsinline
				disablepictureinpicture
				tabindex="-1"
				aria-hidden="true"
			></video>

			<div class="hero__scrim" aria-hidden="true"></div>

			<div class="hero__loader" data-hero-loader aria-hidden="true">
				<span class="hero__loader-line"></span>
				<span class="hero__loader-label"><?php esc_html_e( 'آماده‌سازی تجربه', 'coffee-lebas' ); ?></span>
			</div>
		</div>

		<div class="hero__content shell" data-hero-content>
			<?php if ( $cl_eyebrow ) : ?>
				<span class="hero__eyebrow latin"><?php echo esc_html( $cl_eyebrow ); ?></span>
			<?php endif; ?>

			<h1 class="hero__title"><?php echo esc_html( $cl_title ); ?></h1>
			<p class="hero__lead"><?php echo esc_html( $cl_lead ); ?></p>

			<div class="hero__actions">
				<a href="<?php echo esc_url( $cl_cta_url ); ?>" class="btn btn--light"><?php echo esc_html( $cl_cta ); ?></a>
				<a href="<?php echo esc_url( $cl_link_url ); ?>" class="hero__link">
					<?php echo esc_html( $cl_link ); ?>
					<?php cl_icon( 'arrow', 16 ); ?>
				</a>
			</div>

			<span class="hero__scroll">
				<span class="hero__scroll-line"></span>
				<?php esc_html_e( 'برای حرکت در صحنه اسکرول کنید', 'coffee-lebas' ); ?>
			</span>
		</div>
	</div>
</section>
