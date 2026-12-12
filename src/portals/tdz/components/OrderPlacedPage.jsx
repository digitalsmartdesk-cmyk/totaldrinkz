export default function OrderPlacedPage({ order, onGoShop }) {
  return (
    <section className="tdz-done-page">
      <span className="tdz-done-order-no mono">{order.no}</span>
      <h1 className="tdz-done-title">Order placed</h1>
      <p className="tdz-done-text">
        {order.items} items · {order.total} after a {order.discount} discount.
        <br />
        Placed for {order.name}.
      </p>
      <button type="button" className="tdz-btn-primary" style={{ marginTop: '12px', minHeight: '52px', padding: '0 32px' }} onClick={onGoShop}>
        Continue shopping
      </button>
    </section>
  )
}
