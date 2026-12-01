import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Checkout({ cart, total, placeOrder }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    payment: "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Check every field and return an object of error messages
  function validate() {
    const newErrors = {};

    if (form.name.trim() === "") {
      newErrors.name = "Name is required.";
    } else if (!/^[A-Za-z ]{3,}$/.test(form.name.trim())) {
      newErrors.name = "Name must have at least 3 letters (only alphabets).";
    }

    if (form.phone.trim() === "") {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[6-9][0-9]{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10 digit number starting with 6-9.";
    }

    if (form.email.trim() === "") {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (form.address.trim() === "") {
      newErrors.address = "Address is required.";
    } else if (form.address.trim().length < 10) {
      newErrors.address = "Address must be at least 10 characters.";
    }

    if (form.pincode.trim() === "") {
      newErrors.pincode = "Pincode is required.";
    } else if (!/^[0-9]{6}$/.test(form.pincode.trim())) {
      newErrors.pincode = "Pincode must be exactly 6 digits.";
    }

    if (form.payment === "") {
      newErrors.payment = "Please select a payment method.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    // If there is no error, place the order
    if (Object.keys(newErrors).length === 0) {
      placeOrder(form);
      navigate("/success");
    }
  }

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h3>Your cart is empty. Add some food first.</h3>
        <Link to="/" className="btn btn-danger mt-3">Browse Menu</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Checkout</h2>
      <div className="row">
        <div className="col-md-7">
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input name="name" className={"form-control " + (errors.name ? "is-invalid" : "")} value={form.name} onChange={handleChange} />
              <div className="invalid-feedback">{errors.name}</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input name="phone" maxLength="10" className={"form-control " + (errors.phone ? "is-invalid" : "")} value={form.phone} onChange={handleChange} />
              <div className="invalid-feedback">{errors.phone}</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input name="email" className={"form-control " + (errors.email ? "is-invalid" : "")} value={form.email} onChange={handleChange} />
              <div className="invalid-feedback">{errors.email}</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Delivery Address</label>
              <textarea name="address" rows="3" className={"form-control " + (errors.address ? "is-invalid" : "")} value={form.address} onChange={handleChange}></textarea>
              <div className="invalid-feedback">{errors.address}</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Pincode</label>
              <input name="pincode" maxLength="6" className={"form-control " + (errors.pincode ? "is-invalid" : "")} value={form.pincode} onChange={handleChange} />
              <div className="invalid-feedback">{errors.pincode}</div>
            </div>

            <div className="mb-3">
              <label className="form-label d-block">Payment Method</label>
              {["Cash on Delivery", "UPI", "Card"].map((method) => (
                <div className="form-check form-check-inline" key={method}>
                  <input className="form-check-input" type="radio" name="payment" value={method} checked={form.payment === method} onChange={handleChange} />
                  <label className="form-check-label">{method}</label>
                </div>
              ))}
              {errors.payment && <div className="text-danger small mt-1">{errors.payment}</div>}
            </div>

            <button type="submit" className="btn btn-danger">Place Order</button>
          </form>
        </div>

        <div className="col-md-5 mt-4 mt-md-0">
          <div className="card">
            <div className="card-body">
              <h5>Order Summary</h5>
              {cart.map((item) => (
                <div className="d-flex justify-content-between" key={item.id}>
                  <span>{item.name} x {item.qty}</span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
              <hr />
              <h5 className="d-flex justify-content-between">
                <span>Total</span>
                <span>₹{total}</span>
              </h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
