import "./Navbar.css";
import { Bell, ChevronDown } from "lucide-react";
import mylogo from "../../assets/logos/my_logo.png";
import myavatars from "../../assets/avatars/profile.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <img src={mylogo} alt="JobConnect Logo" className="logo-image" />
          <h2 className="logo-text">JobConnect</h2>
        </div>

        <div className="navbar-center">
          <a href="/" className="active-link">
            Home
          </a>

          <a href="/">Jobs</a>

          <a href="/">Companies</a>

          <a href="/">Career Advice</a>

          <div className="resource-link">
            <a href="/">Resources</a>
            <ChevronDown size={14} />
          </div>
        </div>

        <div className="navbar-right">
          <button className="employer-btn">For Employers</button>

          <button className="post-job-btn">Post a Job</button>

          <div className="notification-icon">
            <Bell size={18} />
            <span className="notification-dot"></span>
          </div>

          <img
            src={myavatars}
            alt="profile"
            className="profile-image"
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
