import { motion } from "framer-motion";
import {
  Target,
  Lightbulb,
  Rocket,
  Code2,
  Palette,
  Users,
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Lightbulb size={26} />,
      title: "Creative Thinking",
      description:
        "We turn fresh ideas into meaningful digital experiences through creativity and innovation.",
    },
    {
      icon: <Code2 size={26} />,
      title: "Modern Technology",
      description:
        "We use modern technologies to build reliable, responsive, and user-friendly solutions.",
    },
    {
      icon: <Users size={26} />,
      title: "Client Focus",
      description:
        "We believe in understanding business needs and creating solutions that deliver value.",
    },
  ];

  return (
    <section className="about-page">
      <div className="about-container">
        <motion.div
          className="about-hero"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">GET TO KNOW US</span>

          <h1>
            About <span>PixelCraft</span>
          </h1>

          <p>
            We combine creativity, technology, and strategy to
            build digital experiences that help businesses move
            forward.
          </p>
        </motion.div>

        <div className="about-story">
          <motion.div
            className="about-story-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">OUR STORY</span>
            <h2>
              Turning Ideas Into <span>Digital Reality.</span>
            </h2>

            <p>
              PixelCraft Digital is a creative digital solutions
              company focused on helping businesses establish and
              strengthen their online presence.
            </p>

            <p>
              From website development to creative digital
              experiences, our goal is to combine thoughtful
              design with practical technology.
            </p>
          </motion.div>

          <motion.div
            className="about-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-visual-circle">
              <Rocket size={65} />
              <span>CREATE. INNOVATE. GROW.</span>
            </div>
          </motion.div>
        </div>

        <div className="about-mission">
          <div className="mission-card">
            <Target size={30} />
            <h3>Our Mission</h3>
            <p>
              To deliver creative, accessible, and effective digital
              solutions that help businesses achieve their goals.
            </p>
          </div>

          <div className="mission-card">
            <Palette size={30} />
            <h3>Our Vision</h3>
            <p>
              To create meaningful digital experiences through
              innovation, quality, and continuous improvement.
            </p>
          </div>
        </div>

        <div className="about-values">
          <div className="about-values-heading">
            <span className="section-tag">WHAT DRIVES US</span>
            <h2>Our Core Values</h2>
            <p>
              The principles that guide our work and decisions.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((value, index) => (
              <motion.div
                className="about-value-card"
                key={value.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="about-value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
