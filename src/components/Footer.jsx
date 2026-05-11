import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Anbu SuperMarket</h3>
          <p>Near Indian Bank</p>
          <p>Kambainallore 635202</p>
        </div>
        <div className="footer-section">
          <h3>Services</h3>
          <p>Home Delivery Available</p>
          <p>Cash on Delivery Available</p>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Phone: 9876543210</p>
          <p>Email: anbusupermarket@gmail.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Anbu SuperMarket. All copy rights. 2026</p>
      </div>
    </footer>
  );
};

export default Footer;
