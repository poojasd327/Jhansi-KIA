import React, { useState, useEffect, useRef } from "react";
import AccessoryCard from "./AccessoryCard";
import "./accesories.css";
import Hero from '../components/hero';

const Accessories = () => {

  const heroContent = {
    title: "KIA Accessories",
    subtitle: "Enhance your driving experience with genuine KIA accessories",
  };

  const breadcrumbsAccessories = [
    { label: "Home", link: "/" },
    { label: "Accessories" },
  ];



  const [activeFilter, setActiveFilter] = useState("all");
  const [accessories, setAccessories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAccessory, setSelectedAccessory] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const modalRef = useRef(null);

  const categories = [
    { key: "all", label: "All", count: 109 },
    { key: "sonet", label: "SONET", start: 1, end: 45, count: 45 },
    { key: "seltos", label: "SELTOS", start: 46, end: 85, count: 40 },
    { key: "carens", label: "CARENS", start: 86, end: 109, count: 24 },
    { key: "electric", label: "EV6 ELECTRIC", count: 0 },
  ];

  const productHeadings = [
    "Headlamp Garnish - Dark Chrome",
    "Tail Lamp Garnish - Dark Chrome",
    "Fog Lamp Garnish - Dark Chrome",
    "Body Side Moulding - Dark Chro",
    "Orvm Garnish - Dark Chrome",
    "Side Scoop Carbon Finish",
    "Twin Hood Scoops",
    "Rear Boot Garnish - Dark Chrome",
    "Headlamp Garnish - Chrome",
    "Tail Lamp Garnish - Chrome",
    "Fog Lamp Garnish - Chrome",
    "ORVM Garnish Chrome",
    "Wheel Arc Garnish Chrome",
    "Front Bumper Garnish - Chrome",
    "Body Side Molding Chrome",
    "Rear Boot Garnish - Chrome",
    "Door Visor Chrome Insert",
    "Side Step",
    "Door Handle Chrome",
    "Finger Guard Chrome",
    "Orvm Visor",
    "Side Fins",
    "Window Beading Chrome",
    "Mud Flaps",
    "Side Scoop Black",
    "Body Cover - Premium",
    "Door Edge Guard",
    "Head Rest Cushion",
    "3D Cabin Mat",
    "Full Floor Mat",
    "Dual Layer Mat",
    "All Weather Mat",
    "Carpet Mat",
    "3d Trunk Mat",
    "Trunk Sill Guard",
    "Door Sill Guard",
    "Sunshade - Front Window",
    "Screen Protector",
    "Sports Pedal Cover",
    "Key Cover",
    "Coaster Mat",
    "Fr Windshield Sunshade",
    "Car Air Purifier",
    "Mobile Holder With Wireless Charger",
    "Audio Unit Kit - 9 Inch",
    "Side Step",
    "Premium Dual Layer Mat",
    "Premium Boot Mat",
    "Window Side Beading",
    "Floor Mat-3d",
    "Door Visor With Chrome Insert",
    "Body Cover",
    "Tyre Inflator",
    "Body Side Moulding",
    "Wheel Arch Garnish",
    "Coat Hanger",
    "Car Invertor",
    "Window Sunshade Row A",
    "Window Sunshade Row R",
    "Trunk Sill Guard",
    "3d Trunk Mat",
    "Sporty Pedal Cover",
    "Tail Lamp Garnish",
    "Boot Organizer",
    "Neck Rest Cushion",
    "Door Handle Chrome",
    "Premium Cushions",
    "Boot Garnish",
    "ORVM Cover Garnish",
    "Side Garnish",
    "Head Lamp Garnish",
    "Screen Protector",
    "Sill Plate",
    "Lumbar Support",
    "Premium Neck Rest",
    "Back Seat Organizer",
    "Fog Lamp Garnish",
    "Bumper Corner Protector",
    "Dual Port Mobile Charger",
    "Key Cover",
    "Mud Flap",
    "Seat Belt Pad",
    "Finger Guard Film",
    "Door Edge Guard",
    "Cup Holder Coaster",
    "Boot Mat",
    "3d Boot Mat",
    "All Weather Mat - Transparent",
    "C Pillar Garnish",
    "Body Side Moulding Chrome",
    "Front Bumper Garnish",
    "Rear Bumper Garnish",
    "Rear Boot Garnish",
    "Head Lamp Garnish",
    "Orvm Chrome",
    "Wheel Arch Chrome",
    "3d Cabin Mat",
    "Carpet Mat - Standard",
    "Carpet Mat- Premium",
    "Dual Layer Mat",
    "Door Visor - Chrome Insert",
    "Body Cover",
    "Side Step",
    "Door Sill Guard - Non Illuminated",
    "Mud Flap",
    "Door Finger Guard",
    "Door Handle Chrome",
    "Door Edge Guard",
    "Sun Blind A"
  ];

  const productPrices = [
    "1023.00", "2389.00", "814.00", "3463.00", "1314.00", "673.00", "1122.00", 
    "1197.00", "1179.00", "1397.00", "603.00", "898.00", "2021.00", "402.00", 
    "2236.00", "952.00", "2439.00", "16847.00", "1021.00", "1010.00", "336.00", 
    "898.00", "1842.00", "372.00", "415.00", "2622.00", "403.00", "1403.00", 
    "3144.00", "3920.00", "5783.00", "1527.00", "1908.00", "2084.00", "1547.00", 
    "876.00", "1986.00", "461.00", "2079.00", "695.00", "164.00", "766.00", 
    "7828.00", "3782.00", "37647.00", "24709.00", "7903.00", "7280.00", "3515.00", 
    "3260.00", "3060.00", "2730.00", "2911.00", "2776.00", "2496.00", "2686.00", 
    "2330.00", "2283.00", "2088.00", "2080.00", "2245.00", "1976.00", "1856.00", 
    "1856.00", "1602.00", "1455.00", "1525.00", "1336.00", "1228.00", "1116.00", 
    "1071.00", "1039.00", "991.00", "985.00", "954.00", "953.00", "853.00", 
    "821.00", "771.00", "692.00", "712.00", "577.00", "418.00", "392.00", 
    "182.00", "561.00", "1224.00", "4882.00", "945.00", "3074.00", "603.00", 
    "568.00", "1219.00", "1543.00", "1234.00", "2780.00", "4638.00", "1764.00", 
    "4742.00", "10808.00", "5164.00", "2534.00", "23174.00", "1204.00", "756.00",
    "1122.00", "1404.00", "600.00", "2548.00"
  ];

  const getImageUrl = (id) => `/${id}.jpg`;

  const generateAccessoriesData = () => {
    const generatedAccessories = [];
    
    for (let i = 1; i <= 109; i++) {
      let category;
      if (i <= 45) category = "sonet";
      else if (i <= 85) category = "seltos";
      else category = "carens";
      
      generatedAccessories.push({
        id: i,
        category: category,
        image: getImageUrl(i),
        name: productHeadings[i-1],
        price: productPrices[i-1],
        description: `Premium ${category.toUpperCase()} accessory: ${productHeadings[i-1]}`
      });
    }
    
    return generatedAccessories;
  };

  useEffect(() => {
    const fetchAccessories = async () => {
      try {
        setLoading(true);
        const generatedData = generateAccessoriesData();
        setAccessories(generatedData);
        setLoading(false);
      } catch (error) {
        console.error("Error loading accessories:", error);
        setLoading(false);
      }
    };

    setTimeout(() => {
      fetchAccessories();
    }, 600);
  }, []);

  const handleCardClick = (accessory) => {
    setSelectedAccessory(accessory);
    setIsZoomed(false);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedAccessory(null);
    setIsZoomed(false);
    document.body.style.overflow = 'auto';
  };

  const handleModalClick = (e) => {
    if (e.target === modalRef.current || e.target.classList.contains('modal-close-btn')) {
      closeModal();
    }
  };

  const toggleZoom = (e) => {
    e.stopPropagation();
    setIsZoomed(!isZoomed);
  };

  const filteredAccessories = React.useMemo(() => {
    if (activeFilter === "all") return accessories;
    else if (activeFilter === "sonet") return accessories.filter(item => item.id >= 1 && item.id <= 45);
    else if (activeFilter === "seltos") return accessories.filter(item => item.id >= 46 && item.id <= 85);
    else if (activeFilter === "carens") return accessories.filter(item => item.id >= 86 && item.id <= 109);
    else if (activeFilter === "electric") return [];
    return accessories;
  }, [activeFilter, accessories]);

  if (loading) {
    return (
      <div className="accessories-page">
        <div className="container-xxl">
          <div className="section-title">
            <h2>Accessories</h2>
            <div className="separator"></div>
          </div>
          
          <div className="isotope-filters">
            {categories.map((cat) => (
              <div key={cat.key} className="filter-btn skeleton" style={{ height: '48px', width: '130px' }}></div>
            ))}
          </div>
          
          <div className="grid-container">
            {[...Array(12)].map((_, index) => (
              <div key={index} className="grid-item">
                <div className="car-item-3 skeleton" style={{ height: '380px' }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
     <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsAccessories} />
    <div className="accessories-page">
      <div className="container-xxl">
        <div className="section-title">
          <h2>Accessories</h2>
          <p style={{ 
            color: '#666', 
            fontSize: '16px', 
            maxWidth: '600px', 
            margin: '10px auto',
            lineHeight: '1.6'
          }}>
            Browse our collection of {accessories.length} premium accessories
          </p>
        </div>
        
        <div className="isotope-filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`filter-btn ${activeFilter === cat.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.key)}
              disabled={cat.key === "electric" && cat.count === 0}
            >
              {cat.label}
              <span className="category-count">
                ({cat.count})
              </span>
            </button>
          ))}
        </div>
        
        <div className="grid-container">
          {filteredAccessories.length > 0 ? (
            filteredAccessories.map((accessory) => (
              <div 
                key={accessory.id} 
                className={`grid-item ${accessory.category}`}
              >
                <AccessoryCard
                  image={accessory.image}
                  name={accessory.name}
                  price={`₹ ${accessory.price}`}
                  category={accessory.category}
                  id={accessory.id}
                  onClick={() => handleCardClick(accessory)}
                />
              </div>
            ))
          ) : (
            <div className="no-results">
              <h4>No accessories found in this category</h4>
              <p>Try selecting a different filter</p>
              <button 
                className="filter-btn"
                onClick={() => setActiveFilter('all')}
                style={{ marginTop: '15px' }}
              >
                VIEW ALL {accessories.length} ACCESSORIES
              </button>
            </div>
          )}
        </div>
      </div>

      {selectedAccessory && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999
          }}
          onClick={handleModalClick}
          ref={modalRef}
        >
          <button 
            onClick={closeModal}
            style={{
              position: 'absolute',
              top: '30px',
              right: '30px',
              background: 'transparent',
              border: 'none',
              fontSize: '36px',
              cursor: 'pointer',
              color: '#fff',
              width: '50px',
              height: '50px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '300',
              zIndex: 10000
            }}
          >
            ×
          </button>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '60vh',
            marginTop: '-40px',
            marginBottom: '30px'
          }}>
            <img 
              src={selectedAccessory.image} 
              alt={selectedAccessory.name}
              style={{
                maxWidth: '70%',
                maxHeight: '60vh',
                objectFit: 'contain',
                cursor: 'pointer',
                transform: isZoomed ? 'scale(1.8)' : 'scale(1)',
                transition: 'transform 0.3s ease',
                borderRadius: '5px'
              }}
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(!isZoomed);
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://via.placeholder.com/700x500/000000/FFFFFF?text=${encodeURIComponent(selectedAccessory.name)}`;
              }}
            />
          </div>
          
          <div style={{
            position: 'absolute',
            bottom: '50px',
            left: 0,
            right: 0,
            textAlign: 'center',
            color: '#fff'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '40px',
              fontSize: '20px',
              fontWeight: '500'
            }}>
              <div>
                <span style={{ color: '#fff', marginRight: '8px' }}>Model:</span>
                <span style={{ color: '#ff0000', fontWeight: 'bold' }}>
                  {selectedAccessory.category.toUpperCase()}
                </span>
              </div>
              
              <div>
                <span style={{ color: '#fff', marginRight: '8px' }}>Price:</span>
                <span style={{ color: '#ff0000', fontWeight: 'bold' }}>
                  ₹ {selectedAccessory.price}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
};

export default Accessories;