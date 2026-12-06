<?php
/**
 * Checkout form.
 *
 * Overrides woocommerce/templates/checkout/form-checkout.php: billing/shipping
 * and payment sit in the main column, the order summary in a sticky aside.
 *
 * @package CoffeeLebas
 * @version 9.4.0
 */

defined( 'ABSPATH' ) || exit;

do_action( 'woocommerce_before_checkout_form', $checkout );

// If checkout registration is disabled and not logged in, the user cannot checkout.
if ( ! $checkout->is_registration_enabled() && $checkout->is_registration_required() && ! is_user_logged_in() ) {
	echo esc_html( apply_filters( 'woocommerce_checkout_must_be_logged_in_message', __( 'You must be logged in to checkout.', 'woocommerce' ) ) );
	return;
}
?>

<form name="checkout" method="post" class="checkout woocommerce-checkout" action="<?php echo esc_url( wc_get_checkout_url() ); ?>" enctype="multipart/form-data" aria-label="<?php echo esc_attr__( 'Checkout', 'woocommerce' ); ?>">

	<div class="checkout">
		<div class="checkout__main">
			<?php if ( $checkout->get_checkout_fields() ) : ?>

				<?php do_action( 'woocommerce_checkout_before_customer_details' ); ?>

				<section class="checkout__block checkout__block--details">
					<div class="col2-set" id="customer_details">
						<div class="col-1">
							<?php do_action( 'woocommerce_checkout_billing' ); ?>
						</div>
						<div class="col-2">
							<?php do_action( 'woocommerce_checkout_shipping' ); ?>
						</div>
					</div>
				</section>

				<?php do_action( 'woocommerce_checkout_after_customer_details' ); ?>

			<?php endif; ?>

			<section class="checkout__block checkout__block--payment">
				<h2 class="checkout__block-title"><?php esc_html_e( 'روش پرداخت', 'coffee-lebas' ); ?></h2>

				<?php do_action( 'woocommerce_checkout_before_order_review' ); ?>

				<div class="checkout__payment">
					<?php woocommerce_checkout_payment(); ?>
				</div>

				<?php do_action( 'woocommerce_checkout_after_order_review' ); ?>
			</section>
		</div>

		<aside class="checkout__summary" aria-label="<?php esc_attr_e( 'خلاصه سفارش', 'coffee-lebas' ); ?>">
			<h2 class="checkout__block-title"><?php esc_html_e( 'سفارش شما', 'coffee-lebas' ); ?></h2>
			<div id="order_review" class="woocommerce-checkout-review-order">
				<?php woocommerce_order_review(); ?>
			</div>
		</aside>
	</div>

</form>

<?php do_action( 'woocommerce_after_checkout_form', $checkout ); ?>
