import { useEffect, useState } from 'react';
import { fetchOrders } from '../api/mockApi.js';
import OrderStatus from '../components/OrderStatus.jsx';
import PageLoader from '../components/PageLoader.jsx';
import { useApp } from '../state/AppContext.jsx';
import { currency, dateLabel } from '../utils/format.js';

export default function Orders() {
  const { state } = useApp();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders(state.user.id).then(setOrders).finally(() => setLoading(false));
  }, [state.user.id]);

  if (loading) return <PageLoader />;

  return (
    <section className="orders-page">
      <div className="page-heading"><p className="eyebrow">Orders</p><h1>Order history</h1></div>
      {!orders.length ? (
        <div className="empty-state"><h2>No orders yet.</h2><p>Completed checkouts will appear here with status tracking.</p></div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-head">
                <div><strong>{order.id}</strong><span>{dateLabel(order.createdAt)}</span></div>
                <strong>{currency(order.total)}</strong>
              </div>
              <OrderStatus status={order.status} />
              <div className="order-items">
                {order.items.map((item) => <span key={item.id}>{item.name} x {item.qty}</span>)}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
