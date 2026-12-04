import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import dayjs from 'dayjs';
import "./Order.css";
import Classic from '../assets/classic-cheesecake.jpg';
import Chocolate from '../assets/chocolate-cheesecake.jpg';
import Brownie from '../assets/brownie-cheesecake.jpg';
import RedVelvet from '../assets/red_velvet-cheesecake.jpg';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const baseFlavors = {
    Classic,
    Chocolate,
    Brownie,
    "Red Velvet": RedVelvet
}

const toppings = [
    "Chocolate Chips",
    "Caramel Drizzle",
    "Whipped Cream",
    "Pecans",
    "Almonds",
    "Toasted Coconut",
    "Graham Cracker Crumble",
    "Cookie Dough",
    "Mint Chocolate Chips",
    "Caramelized Bananas",
    "Rainbow Sprinkles",
    "Powdered Sugar",
    "White Chocolate Shavings",
    "Peanut Butter Drizzle",
    "Dark Chocolate Drizzle"
];

const Order = () => {

    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [baseFlavor, setBaseFlavor] = useState('');
    const [selectedToppings, setSelectedToppings] = useState([]);
    const [specialRequests, setSpecialRequests] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [deliveryDate, setDeliveryDate] = useState(dayjs().format('YYYY-MM-DD'));

    const navigate = useNavigate();

    const total = baseFlavor
        ? (49.99 + selectedToppings.length * 3.95) * quantity
        : 0;

    const requiredFieldsFilled = customerName.trim() !== "" && customerEmail.trim() !== "" && baseFlavor !== "";

    const handleToppingChange = (topping) => {
        if (selectedToppings.includes(topping)) {
            setSelectedToppings(selectedToppings.filter(t => t !== topping));
        } else {
            setSelectedToppings([...selectedToppings, topping]);
        }
    };

    const handleSubmit = async () => {
        const orderData = {
            customerName,
            customerEmail,
            baseFlavor,
            toppings:
                selectedToppings.length > 0
                    ? selectedToppings.join(", ")
                    : null,
            specialRequests: specialRequests || null,
            quantity,
            deliveryDate
        };

        await axios.post('/api/CheesecakeOrders/add', orderData);
        navigate('/success');
    };

    return (
        <>
            <div className="container order-container">
                <div className="row g-4">
                    <div className="col-lg-8">
                        <div className="order-card">
                            <h1 className="order-title">
                                🍰 Create Your Custom Cheesecake
                            </h1>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label>Customer Name</label>
                                        <input
                                            required
                                            type="text"
                                            className="order-input"
                                            value={customerName}
                                            onChange={(e) => setCustomerName(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label>Customer Email</label>
                                        <input
                                            required
                                            type="email"
                                            className="order-input"
                                            value={customerEmail}
                                            onChange={(e) => setCustomerEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Base Flavor $49.99</label>
                                <select
                                    required
                                    className="order-input"
                                    value={baseFlavor}
                                    onChange={(e) => setBaseFlavor(e.target.value)}
                                >
                                    <option value="">Choose...</option>
                                    <option value="Plain">Classic</option>
                                    <option value="Chocolate">Chocolate</option>
                                    <option value="Red Velvet">Red Velvet</option>
                                    <option value="Brownie">Brownie</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Toppings - $3.95 per</label>
                                <div className="toppings-grid">
                                    {toppings.map((topping) => (
                                        <label key={topping} className="topping-option">
                                            <input
                                                type="checkbox"
                                                checked={selectedToppings.includes(topping)}
                                                onChange={() => handleToppingChange(topping)}
                                            />
                                            {topping}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label>Quantity</label>
                                        <input
                                            type="number"
                                            className="order-input"
                                            min="1"
                                            value={quantity}
                                            onChange={(e) => setQuantity(Number(e.target.value))}
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label>Delivery Date</label>
                                        <input
                                            required
                                            type="date"
                                            className="order-input"
                                            value={deliveryDate}
                                            onChange={(e) => setDeliveryDate(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Special Requests</label>
                                <textarea
                                    className="order-textarea"
                                    value={specialRequests}
                                    onChange={(e) => setSpecialRequests(e.target.value)}
                                />
                            </div>

                            <button className="order-btn" disabled={!requiredFieldsFilled} onClick={handleSubmit}>
                                Submit Order
                            </button>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="summary-card">
                            <h3>🍰 Your Cheesecake</h3>
                            <div className="cheesecake-preview">
                                <img
                                    src={baseFlavors[baseFlavor] || Classic}
                                    alt={baseFlavor || "Cheesecake Preview"}
                                    className="cheesecake-image"
                                />
                            </div>
<hr />
                            <p>
                                <strong>Base Flavor:</strong>
                                <br />
                                {baseFlavor || "Choose..."}
                            </p>

                            <p>
                                <strong>Toppings:</strong>
                                <br />
                                {selectedToppings.length > 0 ? selectedToppings.join(", ") : "None selected"}
                            </p>

                            <p>
                                <strong>Quantity:</strong>
                                <br />
                                {quantity}
                            </p>

                            <p>
                                <strong>Delivery Date:</strong>
                                <br />
                                {deliveryDate}
                            </p>

                            <p>
                                <strong>Special Requests:</strong>
                                <br />
                                {specialRequests || "None"}
                            </p>

                            <hr />

                            <div className="total-section">
                                <span>Total: ${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Order;