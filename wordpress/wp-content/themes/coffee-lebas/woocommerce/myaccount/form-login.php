<?php
/**
 * Login and registration form.
 *
 * Overrides woocommerce/templates/myaccount/form-login.php: shoppers sign in
 * and sign up with a mobile number and a password (see inc/account.php).
 *
 * @package CoffeeLebas
 * @version 9.9.0
 */

defined( 'ABSPATH' ) || exit;

do_action( 'woocommerce_before_customer_login_form' );

$cl_registration = 'yes' === get_option( 'woocommerce_enable_myaccount_registration' );
?>

<section class="cl-auth">
	<header class="cl-auth__head">
		<h1 class="cl-auth__title"><?php esc_html_e( 'حساب کاربری', 'coffee-lebas' ); ?></h1>
		<p class="cl-auth__lead">
			<?php esc_html_e( 'با شماره تلفن و گذرواژه وارد شوید. اطلاعات تماس و آدرس‌هایتان برای خریدهای بعدی ذخیره می‌شود.', 'coffee-lebas' ); ?>
		</p>
	</header>

	<div class="cl-auth__grid<?php echo $cl_registration ? '' : ' cl-auth__grid--single'; ?>">
		<div class="cl-auth__card">
			<h2 class="cl-auth__card-title"><?php esc_html_e( 'ورود', 'coffee-lebas' ); ?></h2>
			<p class="cl-auth__hint"><?php esc_html_e( 'با شماره تلفن یا ایمیل حساب خود وارد شوید.', 'coffee-lebas' ); ?></p>

			<form class="woocommerce-form woocommerce-form-login login cl-auth__form" method="post" novalidate>
				<?php do_action( 'woocommerce_login_form_start' ); ?>

				<p class="form-row">
					<label for="username"><?php esc_html_e( 'شماره تلفن یا ایمیل', 'coffee-lebas' ); ?>&nbsp;<span class="required" aria-hidden="true">*</span></label>
					<input type="text" class="input-text" name="username" id="username" autocomplete="username" inputmode="tel" value="<?php echo ( ! empty( $_POST['username'] ) && is_string( $_POST['username'] ) ) ? esc_attr( wp_unslash( $_POST['username'] ) ) : ''; ?>" required aria-required="true" /><?php // phpcs:ignore WordPress.Security.NonceVerification.Missing ?>
				</p>
				<p class="form-row">
					<label for="password"><?php esc_html_e( 'گذرواژه', 'coffee-lebas' ); ?>&nbsp;<span class="required" aria-hidden="true">*</span></label>
					<input class="input-text" type="password" name="password" id="password" autocomplete="current-password" required aria-required="true" />
				</p>

				<?php do_action( 'woocommerce_login_form' ); ?>

				<div class="cl-auth__meta">
					<label class="woocommerce-form__label woocommerce-form__label-for-checkbox woocommerce-form-login__rememberme">
						<input class="woocommerce-form__input woocommerce-form__input-checkbox" name="rememberme" type="checkbox" id="rememberme" value="forever" />
						<span><?php esc_html_e( 'مرا به خاطر بسپار', 'coffee-lebas' ); ?></span>
					</label>
					<a class="cl-auth__link" href="<?php echo esc_url( wp_lostpassword_url() ); ?>"><?php esc_html_e( 'گذرواژه را فراموش کرده‌اید؟', 'coffee-lebas' ); ?></a>
				</div>

				<p class="form-row cl-auth__actions">
					<?php wp_nonce_field( 'woocommerce-login', 'woocommerce-login-nonce' ); ?>
					<button type="submit" class="button alt" name="login" value="<?php esc_attr_e( 'ورود', 'coffee-lebas' ); ?>"><?php esc_html_e( 'ورود به حساب', 'coffee-lebas' ); ?></button>
				</p>

				<?php do_action( 'woocommerce_login_form_end' ); ?>
			</form>
		</div>

		<?php if ( $cl_registration ) : ?>
			<div class="cl-auth__card cl-auth__card--register">
				<h2 class="cl-auth__card-title"><?php esc_html_e( 'ثبت‌نام', 'coffee-lebas' ); ?></h2>
				<p class="cl-auth__hint"><?php esc_html_e( 'شماره تلفن و گذرواژه انتخاب کنید تا حسابتان ساخته شود.', 'coffee-lebas' ); ?></p>

				<form method="post" class="woocommerce-form woocommerce-form-register register cl-auth__form" <?php do_action( 'woocommerce_register_form_tag' ); ?>>
					<?php do_action( 'woocommerce_register_form_start' ); ?>

					<p class="form-row">
						<label for="reg_phone"><?php esc_html_e( 'شماره تلفن همراه', 'coffee-lebas' ); ?>&nbsp;<span class="required" aria-hidden="true">*</span></label>
						<input type="tel" class="input-text" name="cl_phone" id="reg_phone" autocomplete="tel" inputmode="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" value="<?php echo isset( $_POST['cl_phone'] ) ? esc_attr( wp_unslash( $_POST['cl_phone'] ) ) : ''; ?>" required aria-required="true" /><?php // phpcs:ignore WordPress.Security.NonceVerification.Missing ?>
					</p>
					<p class="form-row">
						<label for="reg_password"><?php esc_html_e( 'گذرواژه', 'coffee-lebas' ); ?>&nbsp;<span class="required" aria-hidden="true">*</span></label>
						<input type="password" class="input-text" name="password" id="reg_password" autocomplete="new-password" minlength="6" required aria-required="true" />
					</p>

					<?php do_action( 'woocommerce_register_form' ); ?>

					<p class="form-row cl-auth__actions">
						<?php wp_nonce_field( 'woocommerce-register', 'woocommerce-register-nonce' ); ?>
						<button type="submit" class="button alt" name="register" value="<?php esc_attr_e( 'ثبت‌نام', 'coffee-lebas' ); ?>"><?php esc_html_e( 'ساخت حساب', 'coffee-lebas' ); ?></button>
					</p>

					<p class="cl-auth__note">
						<?php esc_html_e( 'با ساخت حساب، سفارش‌ها و اطلاعات ارسال شما برای خریدهای بعدی نگه داشته می‌شود.', 'coffee-lebas' ); ?>
					</p>

					<?php do_action( 'woocommerce_register_form_end' ); ?>
				</form>
			</div>
		<?php endif; ?>
	</div>
</section>

<?php do_action( 'woocommerce_after_customer_login_form' ); ?>
