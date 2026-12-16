
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Globe,
  LogOut,
  ArrowUpRight,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <Link to="/" className="dashboard-logo">
          PixelCraft<span>.</span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <nav>
          <NavLink to="/admin/dashboard" end>
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/services">
            <BriefcaseBusiness size={19} />
            Manage Services
          </NavLink>

          <a href="/" target="_blank" rel="noreferrer">
            <Globe size={19} />
            View Website
            <ExternalLink size={14} />
          </a>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <div className="sidebar-admin">
            <div className="admin-avatar">
              {admin?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div>
              <strong>{admin?.name || "Admin"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button className="dashboard-logout" onClick={handleLogout}>
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-eyebrow">ADMINISTRATION</p>
            <h1>Dashboard</h1>
            <p>Welcome back, {admin?.name || "Admin"}!</p>
          </div>

          <div className="dashboard-profile">
            <ShieldCheck size={18} />
            <span>Admin Account</span>
          </div>
        </header>

        <motion.section
          className="dashboard-welcome"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="dashboard-welcome-content">
            <span className="dashboard-tag">PIXELCRAFT DIGITAL</span>

            <h2>Manage Your Digital Presence.</h2>

            <p>
              Control your website services and keep your business
              information updated from one convenient place.
            </p>

            <Link to="/admin/services" className="dashboard-action">
              Manage Services <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.section>

        <section className="dashboard-info">
          <motion.div
            className="dashboard-info-card"
            whileHover={{ y: -5 }}
          >
            <div className="dashboard-card-icon">
              <BriefcaseBusiness size={25} />
            </div>

            <h3>Services Management</h3>

            <p>
              Add new services, update descriptions, and remove
              services that are no longer offered.
            </p>

            <Link to="/admin/services">
              Open Management <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          <motion.div
            className="dashboard-info-card"
            whileHover={{ y: -5 }}
          >
            <div className="dashboard-card-icon">
              <Globe size={25} />
            </div>

            <h3>Public Website</h3>

            <p>
              Visit your public website to see the latest services
              displayed to visitors.
            </p>

            <a href="/" target="_blank" rel="noreferrer">
              Visit Website <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </section>

        <footer className="dashboard-footer">
          © {new Date().getFullYear()} PixelCraft Digital. Admin Portal.
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;
