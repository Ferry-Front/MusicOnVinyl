import React, { useState } from 'react';
import './Cart.css';

const Cart = ({ isOpen, onClose, cartItems, updateQuantity, removeItem }) => {
    const [currentRecommendation, setCurrentRecommendation] = useState(0);

    const recommendations = [
        {
            id: 'rec1',
            vendor: 'Alibi',
            title: 'Eternity',
            price: 19.99,
            image: 'https://images.unsplash.com/photo-1619983081593-e2ba5b543168?w=200&h=200&fit=crop'
        },
        {
            id: 'rec2',
            vendor: 'Music Label',
            title: 'Jazz Fusion Collection',
            price: 19.99,
            image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=200&h=200&fit=crop'
        }
    ];

    const parsePrice = (price) => {
        if (typeof price === 'number') return price;
        return parseFloat(price.replace('€', '').replace(',', '.').trim());
    };

    const calculateTotal = () => {
        return cartItems
            .reduce((total, item) => {
                const itemPrice = parsePrice(item.price);
                return total + itemPrice * item.quantity;
            }, 0)
            .toFixed(2);
    };

    const handleQuantityChange = (itemId, newQuantity) => {
        if (newQuantity > 0) {
            updateQuantity(itemId, newQuantity);
        }
    };

    const nextRecommendation = () => {
        setCurrentRecommendation((prev) =>
            prev < recommendations.length - 1 ? prev + 1 : 0
        );
    };

    const prevRecommendation = () => {
        setCurrentRecommendation((prev) =>
            prev > 0 ? prev - 1 : recommendations.length - 1
        );
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="cart-modal-overlay" onClick={handleOverlayClick}>
            <aside className="cart-modal">
                {/* Header */}
                <header className="cart-header">
                    <div className="cart-header-left">
                        <h2 className="cart-title">Your cart</h2>
                        {cartItems.length > 0 && (
                            <span className="cart-count-pill">
                                {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
                            </span>
                        )}
                        <span className="cart-secure-text">Secure checkout • 256‑bit SSL</span>
                    </div>
                    <button className="cart-close" onClick={onClose} aria-label="Close cart">
                        ×
                    </button>
                </header>

                {/* Content */}
                <div className="cart-main">
                    <div className="cart-content">
                        {cartItems.length === 0 ? (
                            <div className="cart-empty">
                                <h3>Your cart is empty</h3>
                                <p className="cart-empty-sub">
                                    Add your favorite vinyl records and spin them in no time.
                                </p>
                                <button className="primary-btn" onClick={onClose}>
                                    Continue shopping
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* Progress / free shipping banner */}
                                <div className="cart-banner">
                                    <span className="cart-banner-label">Almost there!</span>
                                    <p className="cart-banner-text">
                                        Orders over <strong>€50</strong> ship <strong>for free</strong>.
                                    </p>
                                    <div className="cart-progress">
                                        <div className="cart-progress-fill" />
                                    </div>
                                </div>

                                {/* Cart Items */}
                                <div className="cart-items">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="cart-item">
                                            {/* Image */}
                                            <div className="cart-item-image-wrap">
                                                <img
                                                    src={item.image}
                                                    alt={`${item.artist || ''} ${item.title}`}
                                                    className="cart-item-image"
                                                    onError={(e) => {
                                                        e.target.src =
                                                            'https://via.placeholder.com/100x100/f0f0f0/666?text=No+Image';
                                                    }}
                                                />
                                                {item.format && (
                                                    <span className="cart-item-badge">
                                                        {item.format}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Details + controls */}
                                            <div className="cart-item-body">
                                                <div className="cart-item-top">
                                                    <div className="cart-item-details">
                                                        {item.artist && (
                                                            <p className="cart-item-artist">
                                                                {item.artist}
                                                            </p>
                                                        )}
                                                        <h4 className="cart-item-title">
                                                            {item.title}
                                                        </h4>
                                                        <div className="cart-item-meta">
                                                            {item.variant && (
                                                                <span className="cart-item-variant">
                                                                    {item.variant}
                                                                </span>
                                                            )}
                                                            {item.catalog && (
                                                                <span className="cart-item-catalog">
                                                                    {item.catalog}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="cart-item-price-block">
                                                        <span className="cart-item-price">
                                                            {typeof item.price === 'string'
                                                                ? item.price
                                                                : `€ ${item.price.toFixed(2)}`}
                                                        </span>
                                                        <span className="cart-item-line-total">
                                                            €{' '}
                                                            {(
                                                                parsePrice(item.price) *
                                                                item.quantity
                                                            ).toFixed(2)}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="cart-item-bottom">
                                                    <div className="quantity-controls">
                                                        <button
                                                            className="quantity-btn"
                                                            onClick={() =>
                                                                handleQuantityChange(
                                                                    item.id,
                                                                    item.quantity - 1
                                                                )
                                                            }
                                                            aria-label="Decrease quantity"
                                                        >
                                                            −
                                                        </button>
                                                        <input
                                                            type="number"
                                                            value={item.quantity}
                                                            onChange={(e) =>
                                                                handleQuantityChange(
                                                                    item.id,
                                                                    parseInt(e.target.value) || 1
                                                                )
                                                            }
                                                            className="quantity-input"
                                                            min="1"
                                                        />
                                                        <button
                                                            className="quantity-btn"
                                                            onClick={() =>
                                                                handleQuantityChange(
                                                                    item.id,
                                                                    item.quantity + 1
                                                                )
                                                            }
                                                            aria-label="Increase quantity"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <button
                                                        className="remove-item-btn"
                                                        onClick={() => removeItem(item.id)}
                                                        title="Remove item"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Recommendations */}
                                <section className="cart-recommendations">
                                    <div className="recommendations-header">
                                        <div>
                                            <h3 className="recommendations-title">
                                                You might also like
                                            </h3>
                                            <p className="recommendations-sub">
                                                Hand‑picked vinyls that pair perfectly with your cart.
                                            </p>
                                        </div>
                                        <div className="recommendations-nav">
                                            <button
                                                className="nav-arrow"
                                                onClick={prevRecommendation}
                                                aria-label="Previous recommendation"
                                            >
                                                ‹
                                            </button>
                                            <button
                                                className="nav-arrow"
                                                onClick={nextRecommendation}
                                                aria-label="Next recommendation"
                                            >
                                                ›
                                            </button>
                                        </div>
                                    </div>
                                    <div className="recommendation-item">
                                        <img
                                            src={recommendations[currentRecommendation].image}
                                            alt={recommendations[currentRecommendation].title}
                                            className="recommendation-image"
                                            onError={(e) => {
                                                e.target.src =
                                                    'https://via.placeholder.com/70x70/f0f0f0/666?text=Vinyl';
                                            }}
                                        />
                                        <div className="recommendation-details">
                                            <p className="recommendation-vendor">
                                                {recommendations[currentRecommendation].vendor}
                                            </p>
                                            <h4 className="recommendation-title">
                                                {recommendations[currentRecommendation].title}
                                            </h4>
                                            <div className="recommendation-price">
                                                €{' '}
                                                {recommendations[
                                                    currentRecommendation
                                                ].price.toFixed(2)}
                                            </div>
                                            <button className="secondary-btn add-to-cart-btn">
                                                Add to cart
                                            </button>
                                        </div>
                                    </div>
                                </section>
                            </>
                        )}
                    </div>
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <footer className="cart-footer">
                        <div className="cart-subtotal">
                            <div className="cart-subtotal-left">
                                <span className="subtotal-label">Order summary</span>
                                <span className="subtotal-helper">
                                    Shipping & taxes calculated at checkout
                                </span>
                            </div>
                            <span className="subtotal-amount">€ {calculateTotal()}</span>
                        </div>

                        <button className="primary-btn checkout-main-btn">
                            Checkout now
                        </button>

                        <button className="ghost-btn view-cart-btn">
                            View full cart
                        </button>

                        <div className="payment-section">
                            <span className="payment-label">We accept</span>
                            <div className="payment-methods">
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/american_express.png"
                                    alt="American Express"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/apple_pay.png"
                                    alt="Apple Pay"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/bancontact.png"
                                    alt="Bancontact"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/google_pay.png"
                                    alt="Google Pay"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/maestro.png"
                                    alt="Maestro"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/master.png"
                                    alt="Mastercard"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/paypal.png"
                                    alt="PayPal"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/shopify_pay.png"
                                    alt="Shop Pay"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/unionpay.png"
                                    alt="Union Pay"
                                    className="payment-icon"
                                />
                                <img
                                    src="https://cdn.shopify.com/s/files/1/0057/8938/4802/files/visa.png"
                                    alt="Visa"
                                    className="payment-icon"
                                />
                            </div>
                        </div>
                    </footer>
                )}
            </aside>
        </div>
    );
};

export default Cart;