import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import "./ViewOrders.css";

const ViewOrders = () => {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const getOrders = async () => {
            const { data } = await axios.get('/api/CheesecakeOrders/GetCheesecakeOrders');
            setOrders(data);
            setLoading(false);
        }
        getOrders();

    }, []);

    if (loading) {
        return (
            <div className="container" style={{ marginTop: 80 }}>
                <div className="d-flex flex-column justify-content-center align-items-center" style={{ minHeight: 400 }}>
                    <div className="spinner-border text-dark" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <h4 className="mt-3">Loading orders...</h4>
                </div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="container" style={{ marginTop: 80 }}>
                <div className="d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: 400 }}>
                    <div style={{ fontSize: '5rem' }}>🍰</div>
                    <h2>No Orders Yet</h2>
                    <p>There are currently no cheesecake orders.</p>
                    <Link to="/order" className="btn btn-dark">
                        Create First Order
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container orders-container">
            <div className="orders-card">

                <div className="orders-header">
                    <h1>🍰 Cheesecake Orders</h1>
                    <p>View and manage all customer orders</p>
                </div>

                <table className="orders-table table table-striped table-hover table-bordered">
                    <thead>
                        <tr>
                            <th>Name/Email</th>
                            <th>Base Flavor</th>
                            <th>Toppings</th>
                            <th>Special Requests</th>
                            <th>Quantity</th>
                            <th>Delivery Date</th>
                            <th>Total</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>
                                    <Link className="order-link" to={`/order-details/${order.id}`}>
                                        {order.customerName}
                                        <div className="email-text">{order.customerEmail}</div>
                                    </Link>
                                </td>
                                <td>{order.baseFlavor}</td>
                                <td>{order.toppings || 'N/A'}</td>
                                <td>{order.specialRequests || 'N/A'}</td>
                                <td>{order.quantity}</td>
                                <td>{dayjs(order.deliveryDate).format('M/D/YYYY')}</td>
                                <td className="price-column">
                                    ${((49.99 + ((order.toppings?.split(',').length || 0) * 3.95)) * order.quantity).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
        </div>
    );
}

export default ViewOrders;