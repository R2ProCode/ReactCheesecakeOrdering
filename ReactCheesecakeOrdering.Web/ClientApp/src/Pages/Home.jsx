import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import { Link } from 'react-router-dom';

export default function Home() {

    return (
        <div className="hero-container">
            <div className="hero-banner">
                <div className="text-center">
                    <h1 className="hero-title">
                        🍰 Welcome to The Cheesecake Factory
                    </h1>

                    <p className="hero-subtitle">
                        Create your perfect custom cheesecake masterpiece.
                    </p>

                    <Link to="/order" className="order-btn">
                        Order Your Custom Cheesecake
                    </Link>
                </div>
            </div>
        </div>
    )
};