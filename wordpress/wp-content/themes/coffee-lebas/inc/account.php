<?php
/**
 * Customer accounts.
 *
 * Shoppers sign up with a mobile number and a password instead of an email
 * address: the phone number becomes the username and is also stored as the
 * billing phone, so the account keeps the customer's details for the next
 * order and the same number can be used to log in.
 *
 * The WooCommerce registration form on the My account page is always enabled.
 * The value is filtered rather than written to the database, so a child theme
 * or plugin can still turn it off:
 *
 *     add_filter( 'cl_account_registration_enabled', '__return_false' );
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

/**
 * Force the my-account registration form on.
 *
 * @param mixed $value Value WooCommerce is about to read.
 * @return mixed
 */
function cl_account_registration_option( $value ) {
	if ( ! apply_filters( 'cl_account_registration_enabled', true ) ) {
		return $value;
	}

	return 'yes';
}
add_filter( 'pre_option_woocommerce_enable_myaccount_registration', 'cl_account_registration_option' );

/**
 * Let shoppers create the same phone-based account at checkout.
 *
 * @param mixed $value Value WooCommerce is about to read.
 * @return mixed
 */
function cl_account_checkout_signup_option( $value ) {
	if ( ! apply_filters( 'cl_account_registration_enabled', true ) ) {
		return $value;
	}

	return 'yes';
}
add_filter( 'pre_option_woocommerce_enable_signup_and_login_from_checkout', 'cl_account_checkout_signup_option' );

/**
 * The shopper chooses the password instead of waiting for an emailed one.
 *
 * @param mixed $value Value WooCommerce is about to read.
 * @return mixed
 */
function cl_account_generate_option( $value ) {
	if ( ! apply_filters( 'cl_account_registration_enabled', true ) ) {
		return $value;
	}

	return 'no';
}
add_filter( 'pre_option_woocommerce_registration_generate_password', 'cl_account_generate_option' );

/**
 * Normalize a mobile number to the 09xxxxxxxxx shape.
 *
 * Accepts Persian/Arabic digits, spaces, dashes and the +98 / 0098 prefixes.
 *
 * @param string $value Raw input.
 * @return string Normalized number, or an empty string when it is not valid.
 */
function cl_normalize_phone( $value ) {
	$value = trim( (string) $value );

	$value = strtr(
		$value,
		array(
			'۰' => '0',
			'۱' => '1',
			'۲' => '2',
			'۳' => '3',
			'۴' => '4',
			'۵' => '5',
			'۶' => '6',
			'۷' => '7',
			'۸' => '8',
			'۹' => '9',
			'٠' => '0',
			'١' => '1',
			'٢' => '2',
			'٣' => '3',
			'٤' => '4',
			'٥' => '5',
			'٦' => '6',
			'٧' => '7',
			'٨' => '8',
			'٩' => '9',
		)
	);

	$value = preg_replace( '/[^\d+]/', '', $value );

	if ( preg_match( '/^\+98(9\d{9})$/', $value, $match ) ) {
		$value = '0' . $match[1];
	} elseif ( preg_match( '/^0098(9\d{9})$/', $value, $match ) ) {
		$value = '0' . $match[1];
	} elseif ( preg_match( '/^989\d{9}$/', $value ) ) {
		$value = '0' . substr( $value, 2 );
	} elseif ( preg_match( '/^9\d{9}$/', $value ) ) {
		$value = '0' . $value;
	}

	return preg_match( '/^09\d{9}$/', $value ) ? $value : '';
}

/**
 * Internal email address for a phone-only account.
 *
 * The account is identified by the phone number; WooCommerce still needs a
 * unique, valid-looking email. `.invalid` is reserved, so it never delivers.
 *
 * @param string $phone Normalized phone number.
 * @return string
 */
function cl_phone_email( $phone ) {
	return $phone . '@phone.invalid';
}

/**
 * Find a customer by phone number.
 *
 * @param string $phone Normalized phone number.
 * @return WP_User|null
 */
function cl_get_user_by_phone( $phone ) {
	$user = get_user_by( 'login', $phone );

	if ( $user ) {
		return $user;
	}

	$users = get_users(
		array(
			'meta_query' => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				array(
					'key'   => 'billing_phone',
					'value' => $phone,
				),
			),
			'number'     => 1,
		)
	);

	return $users ? $users[0] : null;
}

/**
 * Fill the fields WooCommerce's registration handler expects.
 *
 * The form posts `cl_phone`; the handler reads `username` and `email`, so they
 * are derived from the phone number before it runs (init priority 1).
 */
function cl_prepare_phone_registration() {
	if ( empty( $_POST['register'] ) || empty( $_POST['cl_phone'] ) ) {
		return;
	}

	$phone = cl_normalize_phone( wp_unslash( $_POST['cl_phone'] ) );

	$_POST['cl_phone'] = $phone ? $phone : sanitize_text_field( wp_unslash( $_POST['cl_phone'] ) );
	$_POST['username'] = $phone;
	$_POST['email']    = $phone ? cl_phone_email( $phone ) : 'invalid-' . wp_generate_password( 8, false ) . '@phone.invalid';
}
add_action( 'init', 'cl_prepare_phone_registration', 1 );

/**
 * Validate the phone-based registration form.
 *
 * @param WP_Error $errors   Validation errors.
 * @param string   $username Username.
 * @param string   $password Password.
 * @param string   $email    Email.
 * @return WP_Error
 */
function cl_validate_phone_registration( $errors, $username, $password, $email ) {
	if ( empty( $_POST['cl_phone'] ) ) {
		return $errors;
	}

	$phone = cl_normalize_phone( wp_unslash( $_POST['cl_phone'] ) );

	if ( ! $phone ) {
		$errors->add( 'cl_phone_invalid', __( 'شماره تلفن معتبر نیست؛ نمونه: ۰۹۱۲۳۴۵۶۷۸۹.', 'coffee-lebas' ) );
		return $errors;
	}

	if ( cl_get_user_by_phone( $phone ) ) {
		$errors->add( 'cl_phone_exists', __( 'این شماره تلفن قبلاً ثبت شده است؛ وارد شوید.', 'coffee-lebas' ) );
	}

	if ( strlen( (string) $password ) < 6 ) {
		$errors->add( 'cl_password_short', __( 'گذرواژه باید حداقل ۶ کاراکتر باشد.', 'coffee-lebas' ) );
	}

	return $errors;
}
add_filter( 'woocommerce_process_registration_errors', 'cl_validate_phone_registration', 10, 4 );

/**
 * Store the phone number on the new customer.
 *
 * Runs for the my-account form and for account creation at checkout.
 *
 * @param int $customer_id New customer id.
 */
function cl_save_customer_phone( $customer_id ) {
	$phone = '';

	if ( ! empty( $_POST['cl_phone'] ) ) {
		$phone = cl_normalize_phone( wp_unslash( $_POST['cl_phone'] ) );
	}

	if ( ! $phone && ! empty( $_POST['billing_phone'] ) ) {
		$phone = cl_normalize_phone( wp_unslash( $_POST['billing_phone'] ) );
	}

	if ( ! $phone ) {
		return;
	}

	update_user_meta( $customer_id, 'billing_phone', $phone );

	$user = get_userdata( $customer_id );

	if ( $user && $user->user_login === $phone ) {
		wp_update_user(
			array(
				'ID'           => $customer_id,
				'display_name' => $phone,
			)
		);
	}
}
add_action( 'woocommerce_created_customer', 'cl_save_customer_phone' );

/**
 * Allow logging in with the mobile number.
 *
 * @param WP_User|WP_Error|null $user     Authenticated user, if any.
 * @param string                $username Submitted username.
 * @param string                $password Submitted password.
 * @return WP_User|WP_Error|null
 */
function cl_authenticate_by_phone( $user, $username, $password ) {
	if ( $user instanceof WP_User || empty( $username ) || empty( $password ) ) {
		return $user;
	}

	$phone = cl_normalize_phone( $username );

	if ( ! $phone ) {
		return $user;
	}

	$customer = cl_get_user_by_phone( $phone );

	if ( ! $customer ) {
		return $user;
	}

	if ( wp_check_password( $password, $customer->user_pass, $customer->ID ) ) {
		return new WP_User( $customer->ID );
	}

	return new WP_Error( 'cl_phone_invalid_password', __( 'گذرواژه نادرست است.', 'coffee-lebas' ) );
}
add_filter( 'authenticate', 'cl_authenticate_by_phone', 30, 3 );
