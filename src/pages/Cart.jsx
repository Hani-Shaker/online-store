import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getErrorMessage } from '../api/axios';
import { useCart } from '../context/CartContext';
import { clearCart, getCart, removeCartItem, updateCartItem } from '../services/cartService';
import ErrorState from '../components/ErrorState';
import Spinner from '../components/Spinner';
import './Cart.css';

const money = (value) =>
  new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    minimumFractionDigits: 2,
  }).format(Number(value) || 0);

// The API may return item.product as a populated object or just an id
const productOf = (item) => (item.product && typeof item.product === 'object' ? item.product : {});
const idOfItem = (item) => productOf(item)._id || productOf(item).id || item.product || item._id;
const nameOf = (item) => item.name || productOf(item).name || 'Product';
const imageOf = (item) =>
  item.image || item.images?.[0]?.url || productOf(item).image || productOf(item).images?.[0]?.url || '';
const categoryOf = (item) => {
  const c = item.category ?? productOf(item).category;
  return typeof c === 'object' ? c?.name || '' : c || '';
};
const priceOf = (item) => Number(item.price ?? productOf(item).price) || 0;
const qtyOf = (item) => Number(item.quantity) || 1;

export default function Cart() {
  const navigate = useNavigate();
  const { refreshCart } = useCart();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null); // id of the item being updated, or 'all'

  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const loadCart = useCallback(async () => {
    try {
      setError('');
      const cart = await getCart();
      setItems(cart.items);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Run an API change, then re-sync the list and the Navbar badge from the server
  const mutate = async (id, action) => {
    setBusyId(id);
    try {
      await action();
      await loadCart();
      refreshCart();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const updateQuantity = (item, amount) => {
    const next = qtyOf(item) + amount;
    if (next < 1) return;
    mutate(idOfItem(item), () => updateCartItem(idOfItem(item), next));
  };

  const removeItem = (item) => mutate(idOfItem(item), () => removeCartItem(idOfItem(item)));

  const handleClearCart = () => {
    mutate('all', clearCart);
    setDiscount(0);
    setCouponCode('');
    setCouponMessage('');
    setCouponApplied(false);
  };

  // Coupons are UI-only for now (there is no coupon endpoint yet)
  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();

    if (code === 'SAVE10') {
      setDiscount(10);
      setCouponMessage('10% discount applied successfully!');
      setCouponApplied(true);
    } else if (code === 'SAVE20') {
      setDiscount(20);
      setCouponMessage('20% discount applied successfully!');
      setCouponApplied(true);
    } else {
      setDiscount(0);
      setCouponMessage('Invalid coupon code. Try again.');
      setCouponApplied(false);
    }
  };

  const subtotal = items.reduce((sum, item) => sum + priceOf(item) * qtyOf(item), 0);
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <Spinner className="h-10 w-10" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <ErrorState message={error} onRetry={() => { setLoading(true); loadCart(); }} />
      </div>
    );
  }

  const busy = busyId !== null;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>You have {items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>

          <button onClick={() => navigate('/products')}>Continue Shopping</button>
        </div>
      ) : (
        <>
          <button className="clear-cart-btn" onClick={handleClearCart} disabled={busy}>
            Clear Cart
          </button>

          <div className="cart-content">
            <div className="cart-products">
              {items.map((item) => {
                const id = idOfItem(item);
                const image = imageOf(item);
                const rowBusy = busyId === id || busyId === 'all';

                return (
                  <div className="cart-product" key={id} style={rowBusy ? { opacity: 0.6 } : undefined}>
                    {image ? <img src={image} alt={nameOf(item)} /> : <img alt="" />}

                    <div className="product-info">
                      <h3>{nameOf(item)}</h3>
                      <p>{categoryOf(item)}</p>
                      <strong>{money(priceOf(item))}</strong>
                    </div>

                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item, -1)} disabled={busy || qtyOf(item) <= 1}>
                        −
                      </button>

                      <span>{qtyOf(item)}</span>

                      <button onClick={() => updateQuantity(item, 1)} disabled={busy}>
                        +
                      </button>
                    </div>

                    <div className="product-total">{money(priceOf(item) * qtyOf(item))}</div>

                    <button className="remove-btn" onClick={() => removeItem(item)} disabled={busy}>
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>

              <div className="coupon-box">
                <h3>Have a Coupon?</h3>

                <div className="coupon-input-group">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value);
                      setCouponMessage('');
                      setDiscount(0);
                      setCouponApplied(false);
                    }}
                  />

                  <button onClick={applyCoupon}>Apply</button>
                </div>

                {couponMessage && (
                  <p className={couponApplied ? 'coupon-success' : 'coupon-error'}>{couponMessage}</p>
                )}
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <strong>Free</strong>
              </div>

              {discount > 0 && (
                <div className="summary-row discount-row">
                  <span>Discount ({discount}%)</span>
                  <strong>-{money(discountAmount)}</strong>
                </div>
              )}

              <div className="summary-row total">
                <span>Total</span>
                <strong>{money(total)}</strong>
              </div>

              <button className="checkout-btn" onClick={() => navigate('/checkout')} disabled={busy}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}