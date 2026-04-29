import { useNavigate } from 'react-router-dom';
import { createOrder } from '../api/mockApi.js';
import { useApp } from '../state/AppContext.jsx';
import { currency } from '../utils/format.js';

export default function Checkout() {
  const navigate = useNavigate();
  const { state, dispatch, cartTotal } = useApp();
  const shipping = state.cart.length ? 12 : 0;

  async function placeOrder() {
    if (!state.cart.length) {
      dispatch({ type: 'TOAST', payload: 'Cart is empty' });
      return;
    }
    const order = await createOrder(state.user, state.cart, cartTotal + shipping);
    dispatch({ type: 'CLEAR_CART' });
    dispatch({ type: 'TOAST', payload: `Order ${order.id} placed` });
    navigate('/orders');
  }

  return (
    <section className="checkout-page">
      <div className="page-heading"><p className="eyebrow">Checkout</p><h1>Confirm your order</h1></div>
      <div className="checkout-grid">
        <div className="checkout-panel">
          <h2>Shipping details</h2>
          <label>Full name<input defaultValue={state.user?.name || ''} /></label>
          <label>Address<input defaultValue="42 Market Street, Suite 8" /></label>
          <label>Payment<input defaultValue="Mock card ending 4242" /></label>
        </div>
        <aside className="summary-card">
          <h2>Summary</h2>
          {state.cart.map((item) => <div key={item.id}><span>{item.name} x {item.qty}</span><strong>{currency(item.price * item.qty)}</strong></div>)}
          <div><span>Shipping</span><strong>{currency(shipping)}</strong></div>
          <div className="total-row"><span>Total</span><strong>{currency(cartTotal + shipping)}</strong></div>
          <button className="primary" onClick={placeOrder}>Place order</button>
        </aside>
      </div>
    </section>
  );
}
