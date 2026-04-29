import { Link } from 'react-router-dom';
import { useApp } from '../state/AppContext.jsx';
import { currency } from '../utils/format.js';

export default function Cart() {
  const { state, dispatch, cartTotal } = useApp();
  const shipping = state.cart.length ? 12 : 0;

  if (!state.cart.length) {
    return (
      <section className="empty-state">
        <h1>Your cart is empty.</h1>
        <p>Add a few products and your totals will update here instantly.</p>
        <Link className="primary" to="/products">Browse products</Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="page-heading"><p className="eyebrow">Cart</p><h1>Review your bag</h1></div>
      <div className="cart-layout">
        <div className="cart-list">
          {state.cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h2>{item.name}</h2>
                <p>{currency(item.price)}</p>
                <button className="link-button" onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}>Remove</button>
              </div>
              <div className="qty-control">
                <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty - 1 } })}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty + 1 } })}>+</button>
              </div>
            </article>
          ))}
        </div>
        <aside className="summary-card">
          <h2>Order summary</h2>
          <div><span>Subtotal</span><strong>{currency(cartTotal)}</strong></div>
          <div><span>Shipping</span><strong>{currency(shipping)}</strong></div>
          <div className="total-row"><span>Total</span><strong>{currency(cartTotal + shipping)}</strong></div>
          <Link className="primary" to="/checkout">Checkout</Link>
        </aside>
      </div>
    </section>
  );
}
