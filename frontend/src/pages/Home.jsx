
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Sparkles,
  CheckCircle2,
  Layers,
  Zap,
  Monitor,
  Palette,
  TrendingUp,
  Share2,
  BriefcaseBusiness,
} from "lucide-react";
import api from "../services/api";

const serviceIcons = [
  Code2,
  Palette,
  TrendingUp,
  Share2,
  Layers,
  Zap,
];

const Home = () => {
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);

  const stats = [
    { number: "100%", label: "Creative Approach" },
    { number: "24/7", label: "Digital Presence" },
    { number: "Modern", label: "Technology" },
    { number: "∞", label: "Possibilities" },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get("/services");
        setServices(response.data.services || []);
      } catch (error) {
        console.error("Unable to load services:", error);
        setServices([]);
      } finally {
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-glow"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="eyebrow">
            <span className="live-dot"></span>
            CREATIVE DIGITAL AGENCY
          </div>

          <h1>
            Transforming Ideas
            <br />
            Into <span className="gradient-text">Digital Impact.</span>
          </h1>

          <p className="hero-description">
            We create powerful digital experiences through innovative
            technology, creative design and smart solutions that help
            businesses move forward.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="btn-primary">
              Explore Services <ArrowUpRight size={19} />
            </Link>

            <Link to="/contact" className="btn-secondary">
              Let's Talk <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="hero-trust">
            <CheckCircle2 size={17} />
            <span>Creative Thinking</span>
            <CheckCircle2 size={17} />
            <span>Modern Technology</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="visual-ring"></div>

          <div className="visual-card">
            <div className="visual-card-top">
              <div>
                <span className="visual-dot"></span>
                <span className="visual-dot"></span>
                <span className="visual-dot"></span>
              </div>
              <span className="visual-label">PIXELCRAFT STUDIO</span>
            </div>

            <div className="visual-center">
              <Monitor size={65} strokeWidth={1.3} />
              <h3>Digital Innovation</h3>
              <p>Ideas into reality.</p>
            </div>

            <div className="visual-bottom">
              <span>Design</span>
              <span>Develop</span>
              <span>Grow</span>
            </div>
          </div>

          <div className="floating-tag tag-one">
            <Code2 size={16} /> Development
          </div>

          <div className="floating-tag tag-two">
            <Sparkles size={16} /> Creativity
          </div>
        </motion.div>
      </section>

      {/* STATS SECTION */}
      <section className="stats">
        {stats.map((stat, index) => (
          <motion.div
            className="stat-item"
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section section" id="about">
        <div className="section-container">
          <div className="about-grid">
            <motion.div
              className="about-content"
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-label">
                <Sparkles size={16} /> WHO WE ARE
              </span>

              <h2>
                Building Digital
                <br />
                Experiences That <span className="gradient-text">Matter.</span>
              </h2>

              <p>
                PixelCraft Digital is focused on combining creativity,
                technology and innovation to deliver meaningful digital
                experiences.
              </p>

              <p>
                From modern websites to creative digital solutions,
                we turn ideas into experiences that make a difference.
              </p>

              <Link to="/about" className="text-link">
                Discover Our Story <ArrowUpRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              className="about-visual"
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="about-visual-circle">
                <Sparkles size={65} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DYNAMIC SERVICES SECTION */}
      <section className="services-section section" id="services">
        <div className="section-container">
          <motion.div
            className="services-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">
              <Sparkles size={16} /> WHAT WE DO
            </span>

            <h2>
              Solutions That Drive
              <br />
              <span className="gradient-text">Digital Success.</span>
            </h2>

            <p>
              Explore our creative and technology-driven services
              designed to help your business grow.
            </p>
          </motion.div>

          {servicesLoading ? (
            <div className="empty-state">
              <p>Loading our services...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="empty-state">
              <BriefcaseBusiness size={32} />
              <h3>No services available yet</h3>
              <p>Our services will be displayed here soon.</p>
            </div>
          ) : (
            <div className="services-grid">
              {services.slice(0, 6).map((service, index) => {
                const Icon = serviceIcons[index % serviceIcons.length];

                return (
                  <motion.article
                    className="service-card"
                    key={service._id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -8 }}
                  >
                    <div className="service-top">
                      <div className="service-icon">
                        <Icon size={25} />
                      </div>

                      <ArrowUpRight
                        className="service-arrow"
                        size={21}
                      />
                    </div>

                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                  </motion.article>
                );
              })}
            </div>
          )}

          <div className="services-more">
            <Link to="/services" className="btn-secondary">
              View All Services <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-glow"></div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            LET'S CREATE SOMETHING GREAT
          </span>

          <h2>
            Have an Idea?
            <br />
            Let's Make It <span className="gradient-text">Happen.</span>
          </h2>

          <p>
            Let's work together to turn your vision into a powerful
            digital experience.
          </p>

          <Link to="/contact" className="btn-primary">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </section>
    </>
  );
};

export default Home;
