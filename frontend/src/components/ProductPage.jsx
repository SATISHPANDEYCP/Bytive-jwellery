import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import './ProductPage.css';

const ProductPage = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMetal, setSelectedMetal] = useState(null);
  const [selectedPurity, setSelectedPurity] = useState('18K');
  const [selectedDiamond, setSelectedDiamond] = useState(null);
  const [selectedRingSize, setSelectedRingSize] = useState('');
  const [pincode, setPincode] = useState('500102');
  const [deliveryInfo, setDeliveryInfo] = useState(null);
  const [priceBreakdown, setPriceBreakdown] = useState(null);
  const [availability, setAvailability] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showPriceBreakdown, setShowPriceBreakdown] = useState(false);

  useEffect(() => {
    loadProduct();
  }, []);

  useEffect(() => {
    if (selectedMetal && selectedDiamond) {
      calculatePrice();
    }
  }, [selectedMetal, selectedDiamond]);

  useEffect(() => {
    if (selectedMetal && selectedDiamond && selectedRingSize) {
      checkAvailability();
    }
  }, [selectedMetal, selectedDiamond, selectedRingSize]);

  const loadProduct = async () => {
    try {
      const response = await productAPI.getProduct('INSTOCK');
      setProduct(response.data);

      if (response.data.availableMetals.length > 0) {
        const defaultMetal = response.data.availableMetals.find(m => m.purity === '18K') || response.data.availableMetals[0];
        setSelectedMetal(defaultMetal);
        setSelectedPurity(defaultMetal.purity);
      }
      if (response.data.availableDiamonds.length > 0) {
        setSelectedDiamond(response.data.availableDiamonds[0]);
      }

      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const calculatePrice = async () => {
    try {
      const response = await productAPI.calculatePrice('INSTOCK', {
        metalId: selectedMetal._id,
        diamondId: selectedDiamond._id,
      });
      setPriceBreakdown(response.data);
    } catch (error) {
    }
  };

  const checkAvailability = async () => {
    try {
      const response = await productAPI.checkAvailability('INSTOCK', {
        metalId: selectedMetal._id,
        diamondId: selectedDiamond._id,
        ringSize: selectedRingSize,
      });
      setAvailability(response.data);
    } catch (error) {
    }
  };

  const handleCheckDelivery = async () => {
    try {
      const response = await productAPI.checkDelivery(pincode);
      setDeliveryInfo(response);
    } catch (error) {
      if (error.response && error.response.data) {
        setDeliveryInfo(error.response.data);
      } else {
        setDeliveryInfo({ success: false, message: 'Not deliverable' });
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!product) {
    return <div className="page-error">Product not found</div>;
  }


  return (
    <div className="product-page">
      <div className="product-container">
        <div className="product-left">
          <div className="image-container">
            <button className="wishlist-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <img
              src={product.images[selectedImage]?.url || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800'}
              alt={product.name}
              className="main-image"
            />
          </div>

          <div className="thumbnail-container">
            {product.images.map((image, index) => (
              <div
                key={index}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image.url} alt={`View ${index + 1}`} />
              </div>
            ))}
          </div>

          <div className="features">
            <div className="feature">
              <div className="feature-icon">💎</div>
              <div className="feature-text">Certified Diamonds</div>
            </div>
            <div className="feature">
              <div className="feature-icon">🔬</div>
              <div className="feature-text">Ethically Sourced</div>
            </div>
            <div className="feature">
              <div className="feature-icon">⚙️</div>
              <div className="feature-text">Lifetime Maintenance</div>
            </div>
          </div>
        </div>

        <div className="product-right">
          <div className="badge">Instock</div>

          <h1 className="product-title">{product.name}</h1>
          <p className="product-description">{product.description}</p>

          <div className="certifications">
            {product.certifications.map((cert, index) => (
              <span key={index} className="cert-badge">
                <span className="cert-icon">
                  {cert.name.includes('GIA') ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/>
                      <path d="M13 13l-4 4-2-2 1.41-1.41.59.58 2.59-2.59z"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                    </svg>
                  )}
                </span>
                {cert.name}
              </span>
            ))}
          </div>

          <div className="price-section">
            <div className="regular-price">
              ${priceBreakdown?.breakdown?.finalPrice?.toLocaleString() || '2,450'}
            </div>
            <div className="current-price">
              ${priceBreakdown?.breakdown?.totalAfterDiscount?.toLocaleString() || '2,999'}
            </div>
            {product.exchangeDiscount?.percentage > 0 && (
              <div className="discount-badge">
                {product.exchangeDiscount.percentage}% off on exchange
              </div>
            )}
          </div>

          <div className="customization-section">
            <label className="section-label">DIAMOND SIZE/CARAT</label>
            <div className="select-wrapper">
              <select
                value={selectedDiamond?._id || ''}
                onChange={(e) => {
                  const diamond = product.availableDiamonds.find(d => d._id === e.target.value);
                  setSelectedDiamond(diamond);
                }}
                className="custom-select"
              >
                {product.availableDiamonds.map((diamond) => (
                  <option key={diamond._id} value={diamond._id}>
                    {diamond.displayName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="customization-row">
            <div className="customization-section">
              <label className="section-label">METAL</label>
              <div className="select-wrapper">
                <select
                  value={selectedMetal?._id || ''}
                  onChange={(e) => {
                    const metal = product.availableMetals.find(m => m._id === e.target.value);
                    setSelectedMetal(metal);
                    setSelectedPurity(metal.purity);
                  }}
                  className="custom-select"
                >
                  {product.availableMetals
                    .filter(m => m.purity === selectedPurity)
                    .map((metal) => (
                      <option key={metal._id} value={metal._id}>
                        💎 {metal.displayName}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="customization-section">
              <label className="section-label">PURITY</label>
              <div className="select-wrapper">
                <select
                  className="custom-select"
                  value={selectedPurity}
                  onChange={(e) => {
                    const newPurity = e.target.value;
                    setSelectedPurity(newPurity);
                    const newMetal = product.availableMetals.find(
                      m => m.purity === newPurity && m.type === selectedMetal?.type
                    ) || product.availableMetals.find(m => m.purity === newPurity);
                    if (newMetal) {
                      setSelectedMetal(newMetal);
                    }
                  }}
                >
                  <option value="14K">14K</option>
                  <option value="18K">18K</option>
                </select>
              </div>
            </div>
          </div>

          <div className="customization-section">
            <div className="section-header">
              <label className="section-label">RING SIZE</label>
              <a href="#" className="find-size-link">🔍 Find my size</a>
            </div>
            <div className="select-wrapper">
              <select
                value={selectedRingSize}
                onChange={(e) => setSelectedRingSize(e.target.value)}
                className="custom-select"
              >
                <option value="">Select ring size</option>
                {product.availableRingSizes.map((size) => (
                  <option key={size} value={size}>
                    Size {size}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="delivery-section">
            <label className="section-label">DELIVERY ESTIMATOR</label>
            <div className="pincode-input">
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter pincode"
                maxLength="6"
                className="pincode-field"
              />
              <button onClick={handleCheckDelivery} className="check-btn">
                check
              </button>
            </div>
            {deliveryInfo && (
              <div className={`delivery-info ${!deliveryInfo.success ? 'error' : ''}`}>
                {deliveryInfo.success ? (
                  <>
                    <span className="delivery-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="1" y="3" width="15" height="13"></rect>
                        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                        <circle cx="5.5" cy="18.5" r="2.5"></circle>
                        <circle cx="18.5" cy="18.5" r="2.5"></circle>
                      </svg>
                    </span>
                    <span className="delivery-text">
                      Free shipping delivery by {deliveryInfo.data.estimatedDelivery}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="delivery-icon error">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="15" y1="9" x2="9" y2="15"></line>
                        <line x1="9" y1="9" x2="15" y2="15"></line>
                      </svg>
                    </span>
                    <span className="delivery-text error">
                      Sorry, delivery not available to this pincode
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="price-summary">
            <div className="total-price-label">Total Price</div>
            <div className="total-price-value">
              ${priceBreakdown?.breakdown?.finalPrice?.toLocaleString() || '2,999'}
            </div>
            <div className="tax-info">Inclusive of all taxes</div>
            <button
              className="view-breakdown-btn"
              onClick={() => setShowPriceBreakdown(!showPriceBreakdown)}
            >
              View Price Breakup {showPriceBreakdown ? '▲' : '▼'}
            </button>

            {showPriceBreakdown && priceBreakdown && (
              <div className="price-breakdown">
                <div className="breakdown-row">
                  <span>Base Price</span>
                  <span>${priceBreakdown.breakdown.basePrice}</span>
                </div>
                <div className="breakdown-row">
                  <span>Metal Cost</span>
                  <span>${priceBreakdown.breakdown.metalCost}</span>
                </div>
                <div className="breakdown-row">
                  <span>Diamond Cost</span>
                  <span>${priceBreakdown.breakdown.diamondCost}</span>
                </div>
                <div className="breakdown-row">
                  <span>Making Charges</span>
                  <span>${priceBreakdown.breakdown.makingCharges}</span>
                </div>
                {priceBreakdown.breakdown.discountAmount > 0 && (
                  <div className="breakdown-row discount">
                    <span>Discount ({product.exchangeDiscount.percentage}% on making)</span>
                    <span>-${priceBreakdown.breakdown.discountAmount}</span>
                  </div>
                )}
                <div className="breakdown-row">
                  <span>Tax ({priceBreakdown.breakdown.taxPercentage}%)</span>
                  <span>${priceBreakdown.breakdown.taxAmount}</span>
                </div>
                <div className="breakdown-row total">
                  <span>Total</span>
                  <span>${priceBreakdown.breakdown.finalPrice}</span>
                </div>
              </div>
            )}
          </div>

          <div className="action-buttons">
            <button className="buy-now-btn">Buy Now</button>
            <button className="add-cart-btn">
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
