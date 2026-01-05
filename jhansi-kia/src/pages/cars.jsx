import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import syrosImage from "../assets/syros-removebg-preview.png";
import Hero from '../components/hero';
import sonet from "../assets/sonet.png";
import seltos from "../assets/seltos.png";
import carens from "../assets/carens.png";
import EV6 from "../assets/EV6.png";

const cars = [
  {
    id: 1,
    name: "Sonet",
    image: sonet,
    internalRoute: "/car/sonet", // Changed to internal route
    bookRoute: "/service?tab=e-book", // Changed to internal route
  },
  {
    id: 2,
    name: "Seltos",
    image: seltos,
    internalRoute: "/car/seltos", // Changed to internal route
    bookRoute: "/service?tab=e-book", // Changed to internal route
  },
  {
    id: 3,
    name: "Carens",
    image: carens,
    internalRoute: "/car/carens", // Changed to internal route
    bookRoute: "/service?tab=e-book", // Changed to internal route
  },
  {
    id: 4,
    name: "EV6 Electric", // Updated name for consistency
    image: EV6,
    internalRoute: "/car/ev6", // Changed to internal route
    bookRoute: "/service?tab=e-book", // Changed to internal route
  },
  {
    id: 5,
    name: "Syros",
    image: syrosImage,
    internalRoute: "/car/syros", // Changed to internal route
    bookRoute: "/service?tab=e-book", // Changed to internal route
  },
];

const Car = () => {
  const heroContent = {
    title: "Explore KIA Models",
    subtitle: "Discover our range of innovative, stylish, and reliable vehicles",
  };

  const breadcrumbsCars = [
    { label: "Home", link: "/" },
    { label: "Cars" },
  ];

  const [activeCar, setActiveCar] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCar((prev) => (prev + 1) % cars.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Navigation functions
  const prevCar = () =>
    setActiveCar((prev) => (prev === 0 ? cars.length - 1 : prev - 1));
  const nextCar = () => setActiveCar((prev) => (prev + 1) % cars.length);

  // Function to handle discover click
  const handleDiscoverClick = () => {
    // This would navigate programmatically, but we're using Link components
  };

  return (
    <>
      <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsCars} />
      
      <section className="recent-vehicle white-bg page-section-ptb car-details">
        <div className="container-xxl">
          
          <div className="car-tabs">
            <div className="tab-buttons">
              {cars.map((car, index) => (
                <button
                  key={car.id}
                  className={`tab-btn ${activeCar === index ? "active" : ""}`}
                  onClick={() => setActiveCar(index)}
                >
                  {car.name}
                </button>
              ))}
            </div>
            
            <div className="tab-content">
              {cars.map((car, index) => (
                <div
                  key={car.id}
                  className={`tab-slide ${activeCar === index ? "active" : ""}`}
                >
                  <div className="row">
                    <div className="col-md-8 text-center offset-md-2">
                      <img
                        src={car.image}
                        alt={car.name}
                        className={`car-img ${
                          car.name === "Syros" ? "syros-car" : "large-car"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* Buttons for active car */}
              <div className="kiacarsbtn text-center">
                <ul className="kiacarsbtnul">
                  <li>
                    <Link
                      to={cars[activeCar].internalRoute}
                      className="btn btn-blackj discover-btn"
                    >
                      Discover More
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={cars[activeCar].bookRoute}
                      className="btn btn-blackj book-btn"
                    >
                      Book Now
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            
           
          </div>
        </div>
      </section>
    </>
  );
};

export default Car;