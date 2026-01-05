import "./Hero.css";
import { Link } from "react-router-dom";

const Hero = ({ heroContetnt, breadcrumbs }) => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-text-content">
          <h1>{heroContetnt.title}</h1>
          <p>{heroContetnt.subtitle}</p>

          <nav className="hero-breadcrumbs">
            {breadcrumbs.map((item, index) => (
              <span key={index}>
                {item.link ? (
                  <Link style={{textDecoration : "none", color:"#fff"}} to={item.link}>{item.label}</Link>
                ) : (
                  <span>{item.label}</span>
                )}
                {index < breadcrumbs.length - 1 && <span> / </span>}
              </span>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default Hero;
