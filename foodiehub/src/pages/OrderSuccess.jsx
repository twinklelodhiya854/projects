import { Link } from "react-router-dom";

function OrderSuccess({ lastOrder }) {
  if (!lastOrder) {
    return (
      <div className="container py-5 text-center">
        <h3>No recent order found.</h3>
        <Link to="/" className="btn btn-danger mt-3">Go to Menu</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card mx-auto success-card">
        <div className="card-body text-center">
          <div className="food-emoji">✅</div>
          <h3 className="text-success">Order Placed Successfully!</h3>
          <p>Order ID: <strong>{lastOrder.orderId}</strong></p>
          <p>Thank you, {lastOrder.customer.name}. Your food will reach<br />{lastOrder.customer.address} - {lastOrder.customer.pincode}</p>
          <p>Payment: {lastOrder.customer.payment}</p>
          <ul className="list-unstyled">
            {lastOrder.items.map((item) => (
              <li key={item.id}>{item.name} x {item.qty} = ₹{item.price * item.qty}</li>
            ))}
          </ul>
          <h5>Total Paid: ₹{lastOrder.total}</h5>
          <Link to="/" className="btn btn-danger mt-3">Order More</Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
