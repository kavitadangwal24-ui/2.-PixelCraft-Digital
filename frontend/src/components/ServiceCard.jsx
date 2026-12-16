import { ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const ServiceCard = ({ service, index = 0 }) => {
  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <div className="service-card-top">
        <div className="service-icon">
          <Code2 size={25} />
        </div>

        <span className="service-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="service-card-content">
        <h3>{service.name}</h3>

        <p>{service.description}</p>
      </div>

      <div className="service-card-bottom">
        <span>Explore Service</span>
        <ArrowUpRight size={19} />
      </div>
    </motion.article>
  );
};

export default ServiceCard;
