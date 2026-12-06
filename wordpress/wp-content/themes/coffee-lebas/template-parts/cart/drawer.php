<?php
/**
 * Cart drawer contents. Rendered inside .cart-drawer and replaced wholesale by
 * WooCommerce's cart fragments after every add/remove.
 *
 * @package CoffeeLebas
 */

defined( 'ABSPATH' ) || exit;

$cl_cart       = function_exists( 'WC' ) ? WC()->cart : null;
$cl_items      = $cl_cart ? $cl_cart->get_cart() : array();
$cl_count      = $cl_cart ? (int) $cl_cart->get_cart_contents_count() : 0;
$cl_subtotal   = $cl_cart ? (float) $cl_cart->get_subtotal() : 0;
$cl_threshold  = cl_free_shipping_threshold();
$cl_remaining  = max( 0, $cl_threshold - $cl_subtotal );
$cl_progress   = $cl_threshold > 0 ? min( 100, (int) round( ( $cl_subtotal / $cl_threshold ) * 100 ) ) : 100;
?>
<aside class="cart-drawer__panel">
	<header class="cart-drawer__head">
		<div>
			<span class="eyebrow"><?php esc_html_e( 'سبد خرید', 'coffee-lebas' ); ?></span>
			<h2 class="cart-drawer__title">
				<?php
				if ( $cl_count > 0 ) {
					printf(
						/* translators: %s: item count */
						esc_html__( '%s کالا در سبد شما', 'coffee-lebas' ),
						esc_html( cl_qty( $cl_count ) )
					);
				} else {
					esc_html_e( 'سبد خرید شما خالی است', 'coffee-lebas' );
				}
				?>
			</h2>
		</div>
		<button type="button" class="cart-drawer__close" aria-label="<?php esc_attr_e( 'بستن', 'coffee-lebas' ); ?>" data-close-cart>
			<?php cl_icon( 'close', 20 ); ?>
		</button>
	</header>

	<?php if ( $cl_items ) : ?>
		<div class="cart-drawer__shipping">
			<div class="cart-drawer__shipping-text">
				<?php if ( $cl_remaining > 0 ) : ?>
					<span><?php echo esc_html( cl_price( $cl_remaining ) ); ?> <?php echo esc_html( cl_currency() ); ?></span>
					<?php esc_html_e( 'تا ارسال رایگان', 'coffee-lebas' ); ?>
				<?php else : ?>
					<?php esc_html_e( 'ارسال این سفارش رایگان است', 'coffee-lebas' ); ?>
				<?php endif; ?>
			</div>
			<div class="cart-drawer__progress" aria-hidden="true">
				<span style="width:<?php echo (int) $cl_progress; ?>%"></span>
			</div>
		</div>
	<?php endif; ?>

	<div class="cart-drawer__body">
		<?php if ( ! $cl_items ) : ?>
			<div class="cart-drawer__empty">
				<?php cl_icon( 'bag', 34 ); ?>
				<p><?php esc_html_e( 'هنوز چیزی انتخاب نکرده‌اید. کالکشن جدید منتظر شماست.', 'coffee-lebas' ); ?></p>
				<a href="<?php echo esc_url( cl_shop_url() ); ?>" class="btn btn--solid"><?php esc_html_e( 'مشاهده فروشگاه', 'coffee-lebas' ); ?></a>
			</div>
		<?php else : ?>
			<ul class="cart-lines">
				<?php
				foreach ( $cl_items as $cl_key => $cl_item ) :
					$cl_product = $cl_item['data'];
					if ( ! $cl_product instanceof WC_Product ) {
						continue;
					}
					$cl_link = get_permalink( $cl_product->get_id() );
					?>
					<li class="cart-line">
						<a href="<?php echo esc_url( $cl_link ); ?>" class="cart-line__media">
							<?php
							cl_media_frame(
								(int) $cl_product->get_image_id(),
								array(
									'ratio' => '3 / 4',
									'size'  => 'woocommerce_thumbnail',
									'sizes' => '90px',
									'alt'   => $cl_product->get_name(),
								)
							);
							?>
						</a>
						<div class="cart-line__info">
							<a href="<?php echo esc_url( $cl_link ); ?>" class="cart-line__name"><?php echo esc_html( $cl_product->get_name() ); ?></a>
							<span class="cart-line__meta">
								<?php
								$cl_meta = wc_get_formatted_cart_item_data( $cl_item );
								echo wp_kses_post( $cl_meta ? $cl_meta : '' );
								?>
							</span>
							<div class="cart-line__row">
								<span class="cart-line__qty"><?php echo esc_html( cl_qty( $cl_item['quantity'] ) ); ?> ×</span>
								<span class="cart-line__price"><?php echo esc_html( cl_price( (float) $cl_product->get_price() * (int) $cl_item['quantity'] ) ); ?></span>
								<a class="cart-line__remove" href="<?php echo esc_url( wc_get_cart_remove_url( $cl_key ) ); ?>" aria-label="<?php esc_attr_e( 'حذف از سبد', 'coffee-lebas' ); ?>">
									<?php cl_icon( 'trash', 15 ); ?>
								</a>
							</div>
						</div>
					</li>
				<?php endforeach; ?>
			</ul>
		<?php endif; ?>
	</div>

	<?php if ( $cl_items ) : ?>
		<footer class="cart-drawer__foot">
			<div class="cart-drawer__row">
				<span><?php esc_html_e( 'جمع سبد', 'coffee-lebas' ); ?></span>
				<span><?php echo esc_html( cl_price( $cl_subtotal ) ); ?> <?php echo esc_html( cl_currency() ); ?></span>
			</div>
			<div class="cart-drawer__row cart-drawer__row--muted">
				<span><?php esc_html_e( 'هزینه ارسال', 'coffee-lebas' ); ?></span>
				<span><?php esc_html_e( 'در مرحله پرداخت', 'coffee-lebas' ); ?></span>
			</div>
			<div class="cart-drawer__row cart-drawer__row--total">
				<span><?php esc_html_e( 'مجموع', 'coffee-lebas' ); ?></span>
				<span><?php echo esc_html( cl_price( $cl_subtotal ) ); ?> <?php echo esc_html( cl_currency() ); ?></span>
			</div>

			<div class="cart-drawer__actions">
				<a href="<?php echo esc_url( wc_get_checkout_url() ); ?>" class="btn btn--solid btn--block"><?php esc_html_e( 'تکمیل خرید', 'coffee-lebas' ); ?></a>
				<a href="<?php echo esc_url( wc_get_cart_url() ); ?>" class="btn btn--block"><?php esc_html_e( 'مشاهده سبد خرید', 'coffee-lebas' ); ?></a>
			</div>
		</footer>
	<?php endif; ?>
</aside>
