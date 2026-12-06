<?php
/**
 * Newsletter section.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="newsletter-section">
	<div class="shell newsletter-section__inner">
		<?php
		cl_section_heading(
			array(
				'align'   => 'center',
				'eyebrow' => __( 'خبرنامه کافه لباس', 'coffee-lebas' ),
				'title'   => __( 'اولین نفر از کالکشن‌های تازه باخبر شو', 'coffee-lebas' ),
				'lead'    => __( 'هر دو هفته یک ایمیل کوتاه: قطعه‌های تازه، راهنمای استایل و تخفیف‌های ویژه اعضا.', 'coffee-lebas' ),
			)
		);

		cl_newsletter_form( 'section' );
		?>

		<p class="newsletter-section__note">
			<?php esc_html_e( 'با عضویت،', 'coffee-lebas' ); ?>
			<span class="link-underline"><?php esc_html_e( 'قوانین و مقررات', 'coffee-lebas' ); ?></span>
			<?php esc_html_e( 'کافه لباس را می‌پذیرید. هر زمان می‌توانید لغو عضویت کنید.', 'coffee-lebas' ); ?>
		</p>

		<?php cl_icon( 'heart', 18, false, 'newsletter-section__mark' ); ?>
	</div>
</section>
