
import { FaMobileAlt, FaRocket, FaPalette } from "react-icons/fa";
import '../Home.css'

const Features = () => {
  return (
    <div className="features-container">
      <div className="feature-card">
        <FaMobileAlt className="feature-icon" />
        <h4 className="feature-title">Responsive Design</h4>
        <p className="feature-text">Looks perfect on every device</p>
      </div>

      <div className="feature-card">
        <FaRocket className="feature-icon" />
        <h4 className="feature-title">Fast Performance</h4>
        <p className="feature-text">Smooth, efficient, and optimized</p>
      </div>

      <div className="feature-card">
        <FaPalette className="feature-icon" />
        <h4 className="feature-title">Modern UI/UX</h4>
        <p className="feature-text">Clean, vibrant, and engaging interfaces</p>
      </div>
    </div>
  );
};

export default Features;