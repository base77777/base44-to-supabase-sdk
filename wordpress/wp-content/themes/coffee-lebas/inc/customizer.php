<?php
/**
 * Customizer — the handful of fields the design exposes to the shop owner.
 *
 * Everything is a theme mod, so a child theme or a filter can override it and no
 * content lives in the database schema.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register the panels.
 *
 * @param WP_Customize_Manager $wp_customize Customizer.
 */
function cl_customize_register( $wp_customize ) {
	$wp_customize->add_panel(
		'cl_panel',
		array(
			'title'    => __( 'کافه لباس', 'coffee-lebas' ),
			'priority' => 25,
		)
	);

	/* ---- Hero copy ------------------------------------------------------ */
	$wp_customize->add_section(
		'cl_hero',
		array(
			'title' => __( 'بخش هیرو', 'coffee-lebas' ),
			'panel' => 'cl_panel',
		)
	);

	$hero_fields = array(
		'cl_hero_eyebrow'  => array( __( 'متن بالای عنوان', 'coffee-lebas' ), 'text', 'Autumn — Winter 2026' ),
		'cl_hero_title'    => array( __( 'عنوان', 'coffee-lebas' ), 'text', 'استایل جدیدت را کشف کن' ),
		'cl_hero_lead'     => array( __( 'توضیح', 'coffee-lebas' ), 'textarea', 'جدیدترین ترندهای دنیای مد، انتخابی برای زیبایی و اعتمادبه‌نفس تو' ),
		'cl_hero_cta'      => array( __( 'متن دکمه', 'coffee-lebas' ), 'text', 'مشاهده کالکشن' ),
		'cl_hero_cta_url'  => array( __( 'لینک دکمه', 'coffee-lebas' ), 'url', '' ),
		'cl_hero_link'     => array( __( 'متن لینک دوم', 'coffee-lebas' ), 'text', 'داستان کافه لباس' ),
		'cl_hero_link_url' => array( __( 'لینک دوم', 'coffee-lebas' ), 'url', '' ),
	);

	foreach ( $hero_fields as $id => $field ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $field[2],
				'sanitize_callback' => 'url' === $field[1] ? 'esc_url_raw' : 'sanitize_text_field',
				'transport'         => 'refresh',
			)
		);

		$wp_customize->add_control(
			$id,
			array(
				'label'   => $field[0],
				'section' => 'cl_hero',
				'type'    => $field[1],
			)
		);
	}

	/* ---- Announcement bar ------------------------------------------------ */
	$wp_customize->add_section(
		'cl_announcement',
		array(
			'title'       => __( 'نوار اطلاعیه بالای سایت', 'coffee-lebas' ),
			'panel'       => 'cl_panel',
			'description' => __( 'هر خط، یک پیام در نوار بالای سایت است. برای حذف یک پیام، خط آن را پاک کنید. اگر کادر را خالی بگذارید، متن‌های پیش‌فرض نمایش داده می‌شوند.', 'coffee-lebas' ),
		)
	);

	$wp_customize->add_setting(
		'cl_announcement_text',
		array(
			'default'           => '',
			'sanitize_callback' => 'sanitize_textarea_field',
			'transport'         => 'refresh',
		)
	);

	$wp_customize->add_control(
		'cl_announcement_text',
		array(
			'label'       => __( 'متن پیام‌ها', 'coffee-lebas' ),
			'description' => __( 'مثال: ارسال رایگان برای خرید نقدی بالای ۹٬۰۰۰٬۰۰۰ تومان', 'coffee-lebas' ),
			'section'     => 'cl_announcement',
			'type'        => 'textarea',
			'input_attrs' => array(
				'rows' => 4,
				'dir'  => 'rtl',
			),
		)
	);

	/* ---- Section images -------------------------------------------------- */
	$wp_customize->add_section(
		'cl_images',
		array(
			'title'       => __( 'تصاویر بخش‌ها', 'coffee-lebas' ),
			'panel'       => 'cl_panel',
			'description' => __( 'تصاویر بخش‌های کالکشن جدید، بنر تخفیف و درباره ما. اندازه پیشنهادی ۱۲۰۰×۱۵۰۰ پیکسل است.', 'coffee-lebas' ),
		)
	);

	$image_fields = array(
		'cl_image_collection-new'      => __( 'کالکشن جدید', 'coffee-lebas' ),
		'cl_image_banner-sale'         => __( 'بنر تخفیف', 'coffee-lebas' ),
		'cl_image_about-coffee-lebas'  => __( 'درباره کافه لباس', 'coffee-lebas' ),
		'cl_badge_enamad'              => __( 'نماد اعتماد الکترونیکی', 'coffee-lebas' ),
		'cl_badge_samandehi'           => __( 'نماد ساماندهی', 'coffee-lebas' ),
		'cl_badge_secure'              => __( 'نشان پرداخت امن', 'coffee-lebas' ),
	);

	foreach ( $image_fields as $id => $label ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => 0,
				'sanitize_callback' => 'absint',
			)
		);

		$wp_customize->add_control(
			new WP_Customize_Media_Control(
				$wp_customize,
				$id,
				array(
					'label'     => $label,
					'section'   => 'cl_images',
					'mime_type' => 'image',
				)
			)
		);
	}

	/* ---- Home banner slider ---------------------------------------------- */
	$wp_customize->add_section(
		'cl_banners',
		array(
			'title'       => __( 'اسلایدر بنر صفحه اصلی', 'coffee-lebas' ),
			'panel'       => 'cl_panel',
			'description' => __( 'بین «انتخاب مشتریان» و «کالکشن جدید» نمایش داده می‌شود؛ اسلایدها با فلش و نقطه‌ها جابه‌جا می‌شوند. برای هر بنر یک تصویر افقی انتخاب کنید (پیشنهاد: ۱۸۰۰×۱۰۰۰ پیکسل). تا وقتی هیچ بنری تنظیم نشده باشد، سه بنر پیش‌فرض قالب نمایش داده می‌شود.', 'coffee-lebas' ),
		)
	);

	for ( $cl_i = 1; $cl_i <= 6; $cl_i++ ) {
		$cl_number = cl_fa_digits( $cl_i );

		$wp_customize->add_setting(
			'cl_banner_' . $cl_i . '_image',
			array(
				'default'           => 0,
				'sanitize_callback' => 'absint',
			)
		);

		$wp_customize->add_control(
			new WP_Customize_Media_Control(
				$wp_customize,
				'cl_banner_' . $cl_i . '_image',
				array(
					/* translators: %s: slide number */
					'label'     => sprintf( __( 'بنر %s — تصویر', 'coffee-lebas' ), $cl_number ),
					'section'   => 'cl_banners',
					'mime_type' => 'image',
				)
			)
		);

		$wp_customize->add_setting(
			'cl_banner_' . $cl_i . '_title',
			array(
				'default'           => '',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		$wp_customize->add_control(
			'cl_banner_' . $cl_i . '_title',
			array(
				/* translators: %s: slide number */
				'label'       => sprintf( __( 'بنر %s — عنوان روی تصویر (اختیاری)', 'coffee-lebas' ), $cl_number ),
				'description' => __( 'اگر خالی بماند، فقط تصویر نمایش داده می‌شود.', 'coffee-lebas' ),
				'section'     => 'cl_banners',
				'type'        => 'text',
			)
		);

		$wp_customize->add_setting(
			'cl_banner_' . $cl_i . '_subtitle',
			array(
				'default'           => '',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		$wp_customize->add_control(
			'cl_banner_' . $cl_i . '_subtitle',
			array(
				/* translators: %s: slide number */
				'label'       => sprintf( __( 'بنر %s — توضیح کوتاه (اختیاری)', 'coffee-lebas' ), $cl_number ),
				'section'     => 'cl_banners',
				'type'        => 'text',
			)
		);

		$wp_customize->add_setting(
			'cl_banner_' . $cl_i . '_cta',
			array(
				'default'           => '',
				'sanitize_callback' => 'sanitize_text_field',
			)
		);

		$wp_customize->add_control(
			'cl_banner_' . $cl_i . '_cta',
			array(
				/* translators: %s: slide number */
				'label'       => sprintf( __( 'بنر %s — متن دکمه (اختیاری)', 'coffee-lebas' ), $cl_number ),
				'description' => __( 'اگر خالی بماند، دکمه‌ای روی بنر نمایش داده نمی‌شود.', 'coffee-lebas' ),
				'section'     => 'cl_banners',
				'type'        => 'text',
			)
		);

		$wp_customize->add_setting(
			'cl_banner_' . $cl_i . '_link',
			array(
				'default'           => '',
				'sanitize_callback' => 'esc_url_raw',
			)
		);

		$wp_customize->add_control(
			'cl_banner_' . $cl_i . '_link',
			array(
				/* translators: %s: slide number */
				'label'       => sprintf( __( 'بنر %s — لینک (اختیاری)', 'coffee-lebas' ), $cl_number ),
				'description' => __( 'مثلاً آدرس صفحه فروشگاه یا یک دسته‌بندی.', 'coffee-lebas' ),
				'section'     => 'cl_banners',
				'type'        => 'url',
			)
		);
	}

	/* ---- Contact + socials ----------------------------------------------- */
	$wp_customize->add_section(
		'cl_contact',
		array(
			'title' => __( 'اطلاعات تماس', 'coffee-lebas' ),
			'panel' => 'cl_panel',
		)
	);

	$contact_fields = array(
		'cl_contact_phone'   => array( __( 'تلفن', 'coffee-lebas' ), '۰۲۱-۹۱۰۰۱۲۳۴' ),
		'cl_contact_email'   => array( __( 'ایمیل', 'coffee-lebas' ), 'hello@coffeelebas.ir' ),
		'cl_contact_address' => array( __( 'نشانی', 'coffee-lebas' ), 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۲۴، طبقه دوم' ),
		'cl_contact_hours'   => array( __( 'ساعات کاری', 'coffee-lebas' ), 'شنبه تا پنجشنبه، ۱۰:۰۰ تا ۱۹:۰۰' ),
		'cl_social_instagram' => array( __( 'اینستاگرام', 'coffee-lebas' ), 'https://instagram.com/' ),
		'cl_social_telegram' => array( __( 'تلگرام', 'coffee-lebas' ), 'https://telegram.org/' ),
		'cl_social_whatsapp' => array( __( 'واتساپ', 'coffee-lebas' ), 'https://wa.me/989123456789' ),
		'cl_social_pinterest' => array( __( 'پینترست', 'coffee-lebas' ), 'https://pinterest.com/' ),
	);

	foreach ( $contact_fields as $id => $field ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => $field[1],
				'sanitize_callback' => 0 === strpos( $id, 'cl_social_' ) ? 'esc_url_raw' : 'sanitize_text_field',
			)
		);

		$wp_customize->add_control(
			$id,
			array(
				'label'   => $field[0],
				'section' => 'cl_contact',
				'type'    => 0 === strpos( $id, 'cl_social_' ) ? 'url' : 'text',
			)
		);
	}

	/* ---- Enamad trust seal ----------------------------------------------- */
	$wp_customize->add_section(
		'cl_enamad',
		array(
			'title'       => __( 'نماد اعتماد الکترونیکی (اینماد)', 'coffee-lebas' ),
			'panel'       => 'cl_panel',
			'description' => __( 'کد رسمی دریافتی از پنل اینماد را در کادر زیر قرار دهید. نماد در ناحیه اعتماد فوتر نمایش داده می‌شود و لینک آن صفحه تأیید رسمی اینماد را در تب جدید باز می‌کند.', 'coffee-lebas' ),
		)
	);

	$wp_customize->add_setting(
		'cl_enamad_enabled',
		array(
			'default'           => true,
			'sanitize_callback' => 'wp_validate_boolean',
			'transport'         => 'refresh',
		)
	);

	$wp_customize->add_control(
		'cl_enamad_enabled',
		array(
			'label'   => __( 'نمایش نماد اینماد', 'coffee-lebas' ),
			'section' => 'cl_enamad',
			'type'    => 'checkbox',
		)
	);

	$wp_customize->add_setting(
		'cl_enamad_embed',
		array(
			'default'           => cl_enamad_default_embed(),
			'sanitize_callback' => 'cl_sanitize_enamad_embed',
			'transport'         => 'refresh',
		)
	);

	$wp_customize->add_control(
		'cl_enamad_embed',
		array(
			'label'       => __( 'کد HTML نماد', 'coffee-lebas' ),
			'description' => __( 'فقط تگ‌های لینک و تصویر نگه داشته می‌شوند؛ اسکریپت و رویدادهای جاوااسکریپت حذف می‌شوند.', 'coffee-lebas' ),
			'section'     => 'cl_enamad',
			'type'        => 'textarea',
			'input_attrs' => array(
				'rows' => 6,
				'dir'  => 'ltr',
			),
		)
	);

	$enamad_size_fields = array(
		'cl_enamad_width'  => __( 'عرض تصویر (پیکسل)', 'coffee-lebas' ),
		'cl_enamad_height' => __( 'ارتفاع تصویر (پیکسل)', 'coffee-lebas' ),
	);

	foreach ( $enamad_size_fields as $id => $label ) {
		$wp_customize->add_setting(
			$id,
			array(
				'default'           => 0,
				'sanitize_callback' => 'absint',
				'transport'         => 'refresh',
			)
		);

		$wp_customize->add_control(
			$id,
			array(
				'label'       => $label,
				'description' => __( 'خالی یا ۰ یعنی اندازه اصلی تصویر.', 'coffee-lebas' ),
				'section'     => 'cl_enamad',
				'type'        => 'number',
				'input_attrs' => array(
					'min'  => 0,
					'max'  => 400,
					'step' => 1,
				),
			)
		);
	}

	$wp_customize->add_setting(
		'cl_enamad_align',
		array(
			'default'           => 'center',
			'sanitize_callback' => 'cl_sanitize_enamad_align',
			'transport'         => 'refresh',
		)
	);

	$wp_customize->add_control(
		'cl_enamad_align',
		array(
			'label'   => __( 'تراز نمایش', 'coffee-lebas' ),
			'section' => 'cl_enamad',
			'type'    => 'select',
			'choices' => array(
				'right'  => __( 'راست', 'coffee-lebas' ),
				'center' => __( 'وسط', 'coffee-lebas' ),
				'left'   => __( 'چپ', 'coffee-lebas' ),
			),
		)
	);
}
add_action( 'customize_register', 'cl_customize_register' );
