import { Link } from "react-router-dom";
import "./Success.css";

export default function Success() {
    return (
        <div className="success-container">
            <div className="success-card">
                <div className="success-icon">🍰</div>

                <h1 className="success-title">
                    Order Successful!
                </h1>

                <p className="success-message">
                    Thank you for your order. Your custom cheesecake has
                    been received and is being prepared.
                </p>

                <Link to="/" className="success-btn">
                    Return Home
                </Link>
            </div>
        </div>
    );
}