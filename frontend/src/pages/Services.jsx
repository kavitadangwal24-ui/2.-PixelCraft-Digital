import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import api from "../services/api";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get("/services");
        setServices(response.data.services || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load services. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="services-section">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">
            <Sparkles size={16} />
            WHAT WE OFFER
          </span>

          <h1>
            Our <span>Services</span>
          </h1>

          <p>
            Creative digital solutions designed to help
            your business grow and succeed.
          </p>
        </motion.div>

        {loading && (
          <div className="loading-screen">
            <p>Loading our services...</p>
          </div>
        )}

        {!loading && error && (
          <div className="empty-state">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && services.length === 0 && (
          <div className="empty-state">
            <h3>No services available yet</h3>
            <p>Our services will be displayed here soon.</p>
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard
                key={service._id}
                service={service}
                index={index}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default Services;
