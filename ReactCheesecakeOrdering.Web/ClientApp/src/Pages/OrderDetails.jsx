import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from 'react-router-dom';
import dayjs from 'dayjs';
import './OrderDetails.css';

const ViewOrderDetails = () => {

    const [order, setOrder] = useState({
        customerName: '',
        customerEmail: '',
        baseFlavor: '',
        toppings: '',
        specialRequests: '',
        quantity: '',
        deliveryDate: ''
    });
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const getOrder = async () => {
            const { data } = await axios.get(`/api/CheesecakeOrders/GetCheesecakeOrder?id=${id}`);
            //const { data } = await axios.get('/api/CheesecakeOrders/GetCheesecakeOrder', { params: { id } });
            setOrder(data);
        };

        getOrder();
    }, []);

    if (!order) {
        return (
            <div className="loading-container">
                <div className="spinner-border cheesecake-spinner" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <h4 className="mt-3">Loading order...</h4>
            </div>
        );
    }

    return (
        <div className="container order-details-container">
            <div className="order-details-card">

                <div className="details-header">
                    <h1>🍰 Cheesecake Order Details</h1>
                </div>

                <div className="details-row">
                    <span className="details-label">Customer:</span>
                    <span className="details-value">{order.customerName}</span>
                </div>

                <div className="details-row">
                    <span className="details-label">Email:</span>
                    <span className="details-value">{order.customerEmail}</span>
                </div>

                <div className="details-row">
                    <span className="details-label">Base Flavor:</span>
                    <span className="details-value">{order.baseFlavor}</span>
                </div>

                <div className="details-row">
                    <span className="details-label">Toppings:</span>
                    <span className="details-value">{order.toppings || 'N/A'}</span>
                </div>

                <div className="details-row">
                    <span className="details-label">Special Requests:</span>
                    <span className="details-value">{order.specialRequests || 'N/A'}</span>
                </div>

                <div className="details-row">
                    <span className="details-label">Quantity:</span>
                    <span className="details-value">{order.quantity}</span>
                </div>

                <div className="details-row">
                    <span className="details-label">Delivery Date:</span>
                    <span className="details-value">{dayjs(order.deliveryDate).format('M/D/YYYY')}</span>
                </div>

                <div className="details-row total-row">
                    <span className="details-label">Total:</span>
                    <span className="details-price">
                        ${((49.99 + ((order.toppings?.split(',').length || 0) * 3.95)) * order.quantity).toFixed(2)}
                    </span>
                </div>

                <div className="details-actions">
                    <Link to="/view-orders" className="back-btn">
                        Back to Orders
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ViewOrderDetails;