const statuses = ['processing', 'shipped', 'delivered'];

export default function OrderStatus({ status }) {
  const activeIndex = statuses.indexOf(status);
  return (
    <div className="status-track">
      {statuses.map((item, index) => (
        <div className={`status-step ${index <= activeIndex ? 'done' : ''}`} key={item}>
          <span />
          <small>{item}</small>
        </div>
      ))}
    </div>
  );
}
