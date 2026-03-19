import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [openSections, setOpenSections] = useState({
    brand: false,
    support: false,
    community: false,
    contact: false
  });

  const navigate = useNavigate();

  const handleSubscribe = () => {
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const handleLinkClick = (path) => {
    navigate(path);
  };

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };


  const paymentMethods = [
    { 
     
      name: 'Amazon Pay',
      image: './src/assets/Payment Icons/Amazon pay.jpg'
    },
    { 
     
      name: 'Apple Pay',
      image: '/src/assets/Payment Icons/Apple pay.jpg'
    },
    { 
    
      name: 'Bitcoin',
      image: '/src/assets/Payment Icons/Bitcoin.jpg'
    },
    { 
     
      name: 'Google Pay',
      image: '/src/assets/Payment Icons/Google Pay.jpg'
    },
    { 
     
      name: 'Mastercard',
      image: '/src/assets/Payment Icons/Mastercard.jpg'
    },
    { 
    
      name: 'PayPal',
      image: '/src/assets/Payment Icons/Paypal.jpg'
    },
    { 
      
      name: 'Amazon Pay',
      image: '/src/assets/Payment Icons/Amazon pay.jpg'
    },
    { 
   
      name: 'Visa Electronics',
      image: '/src/assets/Payment Icons/Visa Electronics.jpg'
    },
    { 
    
      name: 'Visa',
      image: '/src/assets/Payment Icons/Visa.jpg'
    }
  ];

  return (
    <footer className="footer">
      {/* FontAwesome CDN */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
    
      <div className="wave-header">
        <div className="wave-inner-header"></div>
        
        <div className="waves">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            xmlnsXlink="http://www.w3.org/1999/xlink"
            viewBox="0 24 150 28" 
            preserveAspectRatio="none" 
            shapeRendering="auto"
          >
            <defs>
              <path 
                id="gentle-wave"
                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" 
              />
            </defs>
            <g className="parallax">
              <use 
                xlinkHref="#gentle-wave" 
                x="48" 
                y="0" 
                fill="rgba(95, 90, 90, 0.3)" 
              />
              <use 
                xlinkHref="#gentle-wave" 
                x="48" 
                y="3" 
                fill="rgba(99, 94, 94, 0.4)" 
              />
              <use 
                xlinkHref="#gentle-wave" 
                x="48" 
                y="5" 
                fill="rgba(94, 90, 90, 0.5)" 
              />
              <use 
                xlinkHref="#gentle-wave" 
                x="48" 
                y="7" 
                fill="#0f0f0f" 
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2 className="newsletter-title">
                GET 10% OFF YOUR FIRST ORDER!
              </h2>
              <p className="newsletter-subtitle">
                Stay up to date on our new releases and subscribe now
              </p>
            </div>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
              />
              <button
                onClick={handleSubscribe}
                className="newsletter-button"
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className={`footer-column ${openSections.brand ? 'open' : ''}`}>
              <h3 
                className="footer-column-title"
                onClick={() => toggleSection('brand')}
              >
                MUSIC ON VINYL
              </h3>
              <div className="footer-content">
                <p className="footer-description">
                  We're a vinyl record label and collective of fans, music lovers and diggers!
                </p>
                <div className="social-icons">
                  <a href="https://facebook.com" className="social-icon" aria-label="Facebook">
                    <i className="fa-brands fa-square-facebook"></i>
                  </a>
                  <a href="https://instagram.com" className="social-icon" aria-label="Instagram">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                  <a href="https://youtube.com" className="social-icon" aria-label="YouTube">
                    <i className="fa-brands fa-youtube"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Support Column */}
            <div className={`footer-column ${openSections.support ? 'open' : ''}`}>
              <h3 
                className="footer-column-title"
                onClick={() => toggleSection('support')}
              >
                SUPPORT
              </h3>
              <div className="footer-content">
                <ul className="footer-links">
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/faq')} 
                      className="footer-link"
                    >
                      FAQ
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/contact')} 
                      className="footer-link"
                    >
                      Contact
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/privacy')} 
                      className="footer-link"
                    >
                      Privacy
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/shipping')} 
                      className="footer-link"
                    >
                      Shipping
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/terms-conditions')} 
                      className="footer-link"
                    >
                      Terms and Conditions
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/refund-policy')} 
                      className="footer-link"
                    >
                      Refund Policy
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/returns')} 
                      className="footer-link"
                    >
                      Returns
                    </button>
                  </li>
                </ul>
              </div>
            </div>

        
            <div className={`footer-column ${openSections.community ? 'open' : ''}`}>
              <h3 
                className="footer-column-title"
                onClick={() => toggleSection('community')}
              >
                COMMUNITY
              </h3>
              <div className="footer-content">
                <ul className="footer-links">
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/our-story')} 
                      className="footer-link"
                    >
                      Our Story
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/career')} 
                      className="footer-link"
                    >
                      Career
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/store-locator')} 
                      className="footer-link"
                    >
                      Store Locator
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/become-dealer')} 
                      className="footer-link"
                    >
                      Become a dealer
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/request-release')} 
                      className="footer-link"
                    >
                      Request a Release
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleLinkClick('/gift-card')} 
                      className="footer-link"
                    >
                      Gift Card
                    </button>
                  </li>
                </ul>
              </div>
            </div>

       
            <div className={`footer-column ${openSections.contact ? 'open' : ''}`}>
              <h3 
                className="footer-column-title"
                onClick={() => toggleSection('contact')}
              >
                CONTACT US
              </h3>
              <div className="footer-content">
                <p className="footer-description">
                  For any questions, remarks or just to talk all things vinyl, be sure to reach out to us
                </p>
                <div className="contact-info">
                  <p>PO BOX 9554</p>
                  <p>2003 LN, Haarlem</p>
                  <p>Netherlands</p>
                 <div className="contact-email">
                    <i className="fa-regular fa-envelope"></i>
                    <span>info@musiconvinyl.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-selectors">
              <select className="footer-select">
                <option>Netherlands (EUR €)</option>
                <option>Belgium (EUR €)</option>
                <option>Germany (EUR €)</option>
                <option>France (EUR €)</option>
                <option>United States (USD $)</option>
              </select>
              
              <select className="footer-select">
                <option>English</option>
                <option>Dutch</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>

            <div className="payment-methods">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="payment-icon"
                  title={method.name}
                >
                  <img 
                    src={method.image} 
                    alt={method.name}
                    className="payment-icon-img"
                    onError={(e) => {
                    
                      e.target.style.display = 'none';
                      e.target.parentNode.textContent = method.code;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;