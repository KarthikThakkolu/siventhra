
// import React from "react";
// import { Link } from "react-router-dom";
// import "./Wallpapers.css";

// const wallpaperStyles = [
//   {
//     name: "Modern",
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     name: "Classic",
//     image:
//       "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     name: "Nature",
//     image:
//       "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     name: "Geometric",
//     image:
//       "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     name: "Luxury",
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     name: "Kids",
//     image:
//       "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     name: "Textured",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80",
//   },
//   {
//     name: "Abstract",
//     image:
//       "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=500&q=80",
//   },
// ];

// const roomCollections = [
//   {
//     name: "Living Room",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     name: "Bedroom",
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     name: "Office",
//     image:
//       "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     name: "Commercial",
//     image:
//       "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
//   },
// ];

// const bestSelling = [
//   {
//     name: "Nature Breeze",
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
//   },
//   {
//     name: "Golden Floral",
//     image:
//       "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
//   },
//   {
//     name: "Marble Luxury",
//     image:
//       "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80",
//   },
//   {
//     name: "Botanical",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
//   },
//   {
//     name: "Black Gold",
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
//   },
//   {
//     name: "Wood Texture",
//     image:
//       "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
//   },
// ];

// const benefits = [
//   { icon: "✦", title: "Premium Quality", subtitle: "Wallpapers" },
//   { icon: "♢", title: "Long Lasting", subtitle: "& Durable" },
//   { icon: "⌂", title: "Expert Installation", subtitle: "Support" },
//   { icon: "♡", title: "Enhance Your Space", subtitle: "with Style" },
// ];

// const wallpaperDetailsPath = "/Pages/WallpaperDetails";

// const WallpaperCardLink = ({ children, className = "" }) => (
//   <Link to={wallpaperDetailsPath} className={className}>
//     {children}
//   </Link>
// );

// function Wallpapers() {
//   return (
//     <div className="wallpaper-page">

//       {/* HERO SECTION */}
//       <section className="wallpaper-hero">
//         <div className="wallpaper-hero-content">
//           <span className="wallpaper-hero-small">
//             Premium
//           </span>

//           <h2 className="wallpaper-hero-title">
//             Wallpapers
//           </h2>

//           <p className="wallpaper-hero-description">
//             Transform Your Walls,
//             <br />
//             Transform Your Life
//           </p>

//           <Link
//             to={wallpaperDetailsPath}
//             className="wallpaper-gold-button"
//           >
//             Explore Collections <span>→</span>
//           </Link>
//         </div>
//       </section>

//       {/* STYLE SECTION */}
//       <section className="wallpaper-section">
//         <div className="wallpaper-section-heading">
//           <span className="wallpaper-heading-line"></span>
//           <h3 className="wallpaper-section-title">
//             Explore by Style
//           </h3>
//           <span className="wallpaper-heading-line"></span>
//         </div>

//         <div className="wallpaper-style-grid">
//           {wallpaperStyles.map((style, index) => (
//             <WallpaperCardLink
//               key={index}
//               className="wallpaper-style-card"
//             >
//               <div className="wallpaper-style-image-wrapper">
//                 <img
//                   className="wallpaper-style-image"
//                   src={style.image}
//                   alt={style.name}
//                 />
//               </div>

//               <span className="wallpaper-style-name">
//                 {style.name}
//               </span>
//             </WallpaperCardLink>
//           ))}
//         </div>
//       </section>

//       {/* ROOM COLLECTIONS */}
//       <section className="wallpaper-section">
//         <div className="wallpaper-section-heading">
//           <span className="wallpaper-heading-line"></span>
//           <h3 className="wallpaper-section-title">
//             Collections for Every Space
//           </h3>
//           <span className="wallpaper-heading-line"></span>
//         </div>

//         <div className="wallpaper-room-grid">
//           {roomCollections.map((room, index) => (
//             <WallpaperCardLink
//               key={index}
//               className="wallpaper-room-card"
//             >
//               <img
//                 className="wallpaper-room-image"
//                 src={room.image}
//                 alt={room.name}
//               />

//               <div className="wallpaper-room-overlay">
//                 <span className="wallpaper-room-name">
//                   {room.name}
//                 </span>

//                 <span className="wallpaper-room-explore">
//                   Explore →
//                 </span>
//               </div>
//             </WallpaperCardLink>
//           ))}
//         </div>
//       </section>

//       {/* BEST SELLING */}
//       <section className="wallpaper-section">
//         <div className="wallpaper-section-heading wallpaper-best-heading">
//           <span className="wallpaper-heading-line"></span>
//           <h3 className="wallpaper-section-title">
//             Our Best Selling Wallpapers
//           </h3>
//           <span className="wallpaper-heading-line"></span>

//           <Link
//             to={wallpaperDetailsPath}
//             className="wallpaper-view-all"
//           >
//             View All →
//           </Link>
//         </div>

//         <div className="wallpaper-best-grid">
//           {bestSelling.map((product, index) => (
//             <WallpaperCardLink
//               key={index}
//               className="wallpaper-best-card"
//             >
//               <img
//                 className="wallpaper-best-image"
//                 src={product.image}
//                 alt={product.name}
//               />

//               <span className="wallpaper-best-name">
//                 {product.name}
//               </span>
//             </WallpaperCardLink>
//           ))}
//         </div>
//       </section>

//       {/* BENEFITS */}
//       <section className="wallpaper-benefits">
//         {benefits.map((benefit, index) => (
//           <div className="wallpaper-benefit-card" key={index}>
//             <span className="wallpaper-benefit-icon">
//               {benefit.icon}
//             </span>

//             <span className="wallpaper-benefit-title">
//               {benefit.title}
//             </span>

//             <span className="wallpaper-benefit-subtitle">
//               {benefit.subtitle}
//             </span>
//           </div>
//         ))}
//       </section>

//       {/* CTA */}
//       <section className="wallpaper-bottom-cta">
//         <div className="wallpaper-cta-content">
//           <span className="wallpaper-cta-title">
//             Let's Create Beautiful Spaces Together
//           </span>

//           <span className="wallpaper-cta-description">
//             Get expert advice and explore the perfect wallpaper
//             for your space.
//           </span>
//         </div>

//         <a
//           href="https://wa.me/916383431936"
//           className="wallpaper-cta-whatsapp"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <span>◉</span> Chat with Us
//         </a>
//       </section>

//     </div>
//   );
// }

// export default Wallpapers;





import React, { useState } from "react";
import "./Wallpapers.css";

const collections = [
  {
    name: "3D Wallpapers",
    type: "3D",
    description: "Add depth, dimension and a striking visual identity to your walls.",
    tag: "Statement Designs",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "PVC Wallpapers",
    type: "PVC",
    description: "Beautiful wall finishes with practical and versatile applications.",
    tag: "Everyday Elegance",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Textured Wallpapers",
    type: "Texture",
    description: "Create subtle sophistication with rich textures and tactile finishes.",
    tag: "Natural Beauty",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Floral Wallpapers",
    type: "Floral",
    description: "Bring nature indoors with graceful flowers and botanical patterns.",
    tag: "Inspired By Nature",
    image:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Geometric Wallpapers",
    type: "Geometric",
    description: "Give your interiors a contemporary look with artistic patterns.",
    tag: "Modern Expression",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Custom Wall Murals",
    type: "Murals",
    description: "Turn an ordinary wall into a personalised work of art.",
    tag: "Made For You",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
];

const styles = [
  {
    name: "Botanical",
    detail: "Nature-inspired leaves and greenery",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Abstract",
    detail: "Artistic patterns and contemporary forms",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Classic",
    detail: "Timeless motifs and elegant detailing",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Minimal",
    detail: "Subtle tones and refined simplicity",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
  },
];

const rooms = [
  {
    name: "Living Room",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Bedroom",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Dining Space",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
];

const gallery = [
  {
    name: "Elegant Botanical",
    category: "Living Room",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Soft Neutral Texture",
    category: "Bedroom",
    image:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Modern Statement",
    category: "Dining Room",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
];

const reviews = [
  {
    name: "Priya Sharma",
    role: "Homeowner",
    initial: "P",
    review:
      "Beautiful wallpaper collection and excellent design guidance. The final look of our living room is wonderful.",
  },
  {
    name: "Arjun Reddy",
    role: "Homeowner",
    initial: "A",
    review:
      "Very good collection, customisation and professional installation. Our bedroom looks completely different.",
  },
  {
    name: "Sneha Kumar",
    role: "Customer",
    initial: "S",
    review:
      "We found exactly the design we wanted. The team helped us choose the right finish for our home.",
  },
];

function Wallpapers() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [reviewIndex, setReviewIndex] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    room: "",
    product: "",
  });

  const [formMessage, setFormMessage] = useState("");

  const categories = [
    "All",
    "3D",
    "PVC",
    "Texture",
    "Floral",
    "Geometric",
    "Murals",
  ];

  const filteredCollections =
    activeCategory === "All"
      ? collections
      : collections.filter(
          (item) => item.type === activeCategory
        );

  const updateField = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
    setFormMessage("");
  };

  const scrollToEnquiry = () => {
    document.getElementById("wallpaper-enquiry")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleEnquiry = (event) => {
    event.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setFormMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    const message = `Hello Siventhra Interior & Decors!

I am interested in your wallpaper collections.

Name: ${formData.name}
Phone: ${formData.phone}
Wallpaper Type: ${formData.product}
Room: ${formData.room}

Please share your wallpaper catalogues, designs and pricing.

Thank you.`;

    const url = `https://wa.me/6383431936?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");

    setFormMessage("Your WhatsApp enquiry is ready.");

    setFormData({
      name: "",
      phone: "",
      room: "",
      product: "",
    });
  };

  const nextReview = () => {
    setReviewIndex((previous) =>
      (previous + 1) % reviews.length
    );
  };

  const previousReview = () => {
    setReviewIndex((previous) =>
      previous === 0 ? reviews.length - 1 : previous - 1
    );
  };

  return (
    <div className="wallpapers-page">

      {/* HERO */}

      <section className="wallpapers-hero">
        <div className="wallpapers-hero-shade"></div>

        <div className="wallpapers-hero-content">
          <div className="wallpapers-eyebrow">
            THE ART OF BEAUTIFUL WALLS
          </div>

          <div className="wallpapers-hero-title">
            Give Your Walls
            <br />
            A Beautiful Story.
          </div>

          <div className="wallpapers-hero-description">
            Discover exquisite wallpapers, beautiful textures
            and artistic designs that transform ordinary walls
            into extraordinary spaces.
          </div>

          <div className="wallpapers-hero-actions">
            <div
              className="wallpapers-primary-button"
              onClick={() =>
                document.getElementById("wallpaper-collections")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(event) =>
                event.key === "Enter" &&
                document.getElementById("wallpaper-collections")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Wallpapers <div>↗</div>
            </div>

            <div
              className="wallpapers-outline-button"
              onClick={scrollToEnquiry}
              role="button"
              tabIndex={0}
              onKeyDown={(event) =>
                event.key === "Enter" && scrollToEnquiry()
              }
            >
              Request a Catalogue
            </div>
          </div>

          <div className="wallpapers-hero-note">
            DESIGNED FOR BEAUTIFUL LIVING
          </div>
        </div>

        <div className="wallpapers-hero-index">
          <div>01</div>
          <div className="wallpapers-hero-index-line"></div>
          <div>WALLPAPER COLLECTIONS</div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="wallpapers-intro">
        <div className="wallpapers-intro-left">
          <div className="wallpapers-label">
            BEYOND ORDINARY WALLS
          </div>

          <div className="wallpapers-intro-title">
            Every Wall Deserves
            <br />
            Its Own Personality.
          </div>
        </div>

        <div className="wallpapers-intro-right">
          A thoughtfully selected wallpaper can change the
          entire feeling of a room. From subtle textures to
          statement patterns, discover designs that reflect
          your personality and bring your interiors to life.
        </div>
      </section>

      {/* COLLECTIONS */}

      <section
        className="wallpapers-collections"
        id="wallpaper-collections"
      >
        <div className="wallpapers-section-header">
          <div>
            <div className="wallpapers-label">
              EXPLORE OUR COLLECTION
            </div>

            <div className="wallpapers-section-title">
              Find Your Perfect Wallpaper
            </div>

            <div className="wallpapers-section-description">
              Beautiful finishes. Inspiring patterns. Endless possibilities.
            </div>
          </div>

          <div className="wallpapers-collection-count">
            06 COLLECTIONS
          </div>
        </div>

        <div className="wallpapers-category-list">
          {categories.map((category) => (
            <div
              key={category}
              className={`wallpapers-category-pill ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) =>
                event.key === "Enter" &&
                setActiveCategory(category)
              }
            >
              {category === "All" ? "All Designs" : category}
            </div>
          ))}
        </div>

        <div className="wallpapers-collection-grid">
          {filteredCollections.map((item, index) => (
            <div
              className="wallpapers-collection-card"
              key={item.name}
            >
              <div
                className="wallpapers-collection-image"
                style={{
                  backgroundImage: `url("${item.image}")`,
                }}
              >
                <div className="wallpapers-collection-tag">
                  {item.tag}
                </div>

                <div className="wallpapers-collection-index">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div
                  className="wallpapers-collection-image-action"
                  onClick={scrollToEnquiry}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) =>
                    event.key === "Enter" && scrollToEnquiry()
                  }
                >
                  Enquire Now ↗
                </div>
              </div>

              <div className="wallpapers-collection-info">
                <div className="wallpapers-collection-name">
                  {item.name}
                </div>

                <div className="wallpapers-collection-description">
                  {item.description}
                </div>

                <div
                  className="wallpapers-collection-link"
                  onClick={scrollToEnquiry}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) =>
                    event.key === "Enter" && scrollToEnquiry()
                  }
                >
                  Discover Collection <div>→</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SHOP BY STYLE */}

      <section className="wallpapers-style-section">
        <div className="wallpapers-style-heading">
          <div className="wallpapers-label">
            DESIGNS THAT DEFINE YOU
          </div>

          <div className="wallpapers-section-title">
            Explore by Style
          </div>

          <div className="wallpapers-section-description">
            From timeless classics to modern expressions,
            find a style that feels like yours.
          </div>
        </div>

        <div className="wallpapers-style-grid">
          {styles.map((style, index) => (
            <div className="wallpapers-style-card" key={style.name}>
              <div
                className="wallpapers-style-image"
                style={{
                  backgroundImage: `url("${style.image}")`,
                }}
              ></div>

              <div className="wallpapers-style-overlay"></div>

              <div className="wallpapers-style-content">
                <div className="wallpapers-style-number">
                  0{index + 1}
                </div>

                <div className="wallpapers-style-name">
                  {style.name}
                </div>

                <div className="wallpapers-style-detail">
                  {style.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROOM INSPIRATION */}

      <section className="wallpapers-room-section">
        <div className="wallpapers-section-header">
          <div>
            <div className="wallpapers-label">
              DESIGNED FOR EVERY SPACE
            </div>

            <div className="wallpapers-section-title">
              Shop by Room
            </div>
          </div>

          <div className="wallpapers-room-description">
            Different rooms, different moods.
            Discover the right wallpaper for every corner.
          </div>
        </div>

        <div className="wallpapers-room-grid">
          {rooms.map((room, index) => (
            <div className="wallpapers-room-card" key={room.name}>
              <div
                className="wallpapers-room-image"
                style={{
                  backgroundImage: `url("${room.image}")`,
                }}
              ></div>

              <div className="wallpapers-room-overlay"></div>

              <div className="wallpapers-room-content">
                <div className="wallpapers-room-number">
                  0{index + 1}
                </div>

                <div className="wallpapers-room-name">
                  {room.name}
                </div>

                <div
                  className="wallpapers-room-link"
                  onClick={scrollToEnquiry}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) =>
                    event.key === "Enter" && scrollToEnquiry()
                  }
                >
                  Find Your Design →
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MATERIAL SPOTLIGHT */}

      <section className="wallpapers-material">
        <div className="wallpapers-material-image"></div>

        <div className="wallpapers-material-content">
          <div className="wallpapers-label">
            MATERIALS & FINISHES
          </div>

          <div className="wallpapers-material-title">
            Beauty Begins
            <br />
            With the Right Finish.
          </div>

          <div className="wallpapers-material-description">
            Explore different wallpaper materials and finishes
            to find a solution that suits your design,
            application and maintenance preferences.
          </div>

          <div className="wallpapers-material-list">
            <div className="wallpapers-material-item">
              <div className="wallpapers-material-item-name">
                Vinyl Wallpapers
              </div>
              <div className="wallpapers-material-item-text">
                Versatile designs with a practical surface finish.
              </div>
            </div>

            <div className="wallpapers-material-item">
              <div className="wallpapers-material-item-name">
                Non-Woven Wallpapers
              </div>
              <div className="wallpapers-material-item-text">
                A refined wallcovering option with convenient installation.
              </div>
            </div>

            <div className="wallpapers-material-item">
              <div className="wallpapers-material-item-name">
                PVC Wallpapers
              </div>
              <div className="wallpapers-material-item-text">
                Decorative wall finishes for different interior styles.
              </div>
            </div>
          </div>

          <div
            className="wallpapers-material-button"
            onClick={scrollToEnquiry}
            role="button"
            tabIndex={0}
            onKeyDown={(event) =>
              event.key === "Enter" && scrollToEnquiry()
            }
          >
            Ask About Materials ↗
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="wallpapers-process">
        <div className="wallpapers-process-heading">
          <div className="wallpapers-label">
            SIMPLE FROM START TO FINISH
          </div>

          <div className="wallpapers-section-title">
            Your Dream Walls,
            <br />
            Made Simple.
          </div>
        </div>

        <div className="wallpapers-process-grid">
          <div className="wallpapers-process-step">
            <div className="wallpapers-process-icon">01</div>
            <div className="wallpapers-process-name">
              Choose Your Design
            </div>
            <div className="wallpapers-process-text">
              Browse our beautiful collections and choose your favourite.
            </div>
          </div>

          <div className="wallpapers-process-step">
            <div className="wallpapers-process-icon">02</div>
            <div className="wallpapers-process-name">
              Get Your Measurements
            </div>
            <div className="wallpapers-process-text">
              Our team helps measure your walls and plan the material.
            </div>
          </div>

          <div className="wallpapers-process-step">
            <div className="wallpapers-process-icon">03</div>
            <div className="wallpapers-process-name">
              Professional Installation
            </div>
            <div className="wallpapers-process-text">
              Our installation team brings your selected design to life.
            </div>
          </div>
        </div>
      </section>

      {/* WHY SIVENTHRA */}

      <section className="wallpapers-benefits">
        <div className="wallpapers-benefit">
          <div className="wallpapers-benefit-icon">◇</div>
          <div className="wallpapers-benefit-title">
            Curated Designs
          </div>
          <div className="wallpapers-benefit-text">
            Beautiful patterns for every personality.
          </div>
        </div>

        <div className="wallpapers-benefit">
          <div className="wallpapers-benefit-icon">✧</div>
          <div className="wallpapers-benefit-title">
            Quality Materials
          </div>
          <div className="wallpapers-benefit-text">
            Carefully selected materials and finishes.
          </div>
        </div>

        <div className="wallpapers-benefit">
          <div className="wallpapers-benefit-icon">⌂</div>
          <div className="wallpapers-benefit-title">
            Custom Solutions
          </div>
          <div className="wallpapers-benefit-text">
            Designs and quantities for your space.
          </div>
        </div>

        <div className="wallpapers-benefit">
          <div className="wallpapers-benefit-icon">✧</div>
          <div className="wallpapers-benefit-title">
            Expert Installation
          </div>
          <div className="wallpapers-benefit-text">
            Professional finishing and guidance.
          </div>
        </div>
      </section>

      {/* GALLERY */}

      <section className="wallpapers-gallery-section">
        <div className="wallpapers-section-header">
          <div>
            <div className="wallpapers-label">
              OUR DESIGN INSPIRATION
            </div>

            <div className="wallpapers-section-title">
              Spaces We've Transformed
            </div>

            <div className="wallpapers-section-description">
              Beautiful interiors begin with thoughtful details.
            </div>
          </div>

          <div className="wallpapers-gallery-caption">
            SIVENTHRA INTERIOR & DECORS
          </div>
        </div>

        <div className="wallpapers-gallery-grid">
          {gallery.map((item, index) => (
            <div className="wallpapers-gallery-card" key={item.name}>
              <div
                className="wallpapers-gallery-image"
                style={{
                  backgroundImage: `url("${item.image}")`,
                }}
              ></div>

              <div className="wallpapers-gallery-info">
                <div className="wallpapers-gallery-category">
                  {item.category}
                </div>

                <div className="wallpapers-gallery-name">
                  {item.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOMER EXPERIENCES */}

      <section className="wallpapers-reviews">
        <div className="wallpapers-label">
          WHAT OUR CLIENTS SAY
        </div>

        <div className="wallpapers-section-title">
          Customer Experiences
        </div>

        <div className="wallpapers-review-grid">
          {[0, 1].map((offset) => {
            const review =
              reviews[(reviewIndex + offset) % reviews.length];

            return (
              <div className="wallpapers-review-card" key={review.name}>
                <div className="wallpapers-review-header">
                  <div className="wallpapers-review-avatar">
                    {review.initial}
                  </div>

                  <div className="wallpapers-review-person">
                    <div className="wallpapers-review-name">
                      {review.name}
                    </div>
                    <div className="wallpapers-review-role">
                      {review.role}
                    </div>
                  </div>

                  <div className="wallpapers-review-stars">
                    ★★★★★
                  </div>
                </div>

                <div className="wallpapers-review-text">
                  "{review.review}"
                </div>
              </div>
            );
          })}
        </div>

        <div className="wallpapers-review-controls">
          <div
            className="wallpapers-review-arrow"
            onClick={previousReview}
            role="button"
            tabIndex={0}
            onKeyDown={(event) =>
              event.key === "Enter" && previousReview()
            }
          >
            ←
          </div>

          <div className="wallpapers-review-dots">
            {reviews.map((review, index) => (
              <div
                key={review.name}
                className={`wallpapers-review-dot ${
                  reviewIndex === index ? "active" : ""
                }`}
                onClick={() => setReviewIndex(index)}
                role="button"
                tabIndex={0}
                aria-label={`Show review ${index + 1}`}
              ></div>
            ))}
          </div>

          <div
            className="wallpapers-review-arrow"
            onClick={nextReview}
            role="button"
            tabIndex={0}
            onKeyDown={(event) =>
              event.key === "Enter" && nextReview()
            }
          >
            →
          </div>
        </div>
      </section>

      {/* ENQUIRY */}

      <section
        className="wallpapers-enquiry"
        id="wallpaper-enquiry"
      >
        <div className="wallpapers-enquiry-left">
          <div className="wallpapers-label wallpapers-enquiry-label">
            LET'S CREATE BEAUTIFUL WALLS
          </div>

          <div className="wallpapers-enquiry-title">
            Your Walls.
            <br />
            Your Story.
            <br />
            Our Inspiration.
          </div>

          <div className="wallpapers-enquiry-description">
            Request our wallpaper catalogue and discover
            designs that bring your vision to life.
          </div>

          <div className="wallpapers-enquiry-tagline">
            Creative Spaces, Happy Faces.
          </div>
        </div>

        <div className="wallpapers-enquiry-right">
          <div className="wallpapers-form-title">
            Request a Wallpaper Catalogue
          </div>

          <div className="wallpapers-form-subtitle">
            Tell us what you are looking for. Our team will contact you.
          </div>

          <form
            className="wallpapers-form"
            onSubmit={handleEnquiry}
          >
            <div className="wallpapers-form-row">
              <div className="wallpapers-form-field">
                <label className="wallpapers-form-label">
                  Your Name
                </label>

                <input
                  className="wallpapers-form-input"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="wallpapers-form-field">
                <label className="wallpapers-form-label">
                  Phone Number
                </label>

                <input
                  className="wallpapers-form-input"
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={formData.phone}
                  onChange={updateField}
                  maxLength="10"
                  required
                />
              </div>
            </div>

            <div className="wallpapers-form-field">
              <label className="wallpapers-form-label">
                Wallpaper Category
              </label>

              <select
                className="wallpapers-form-input"
                name="product"
                value={formData.product}
                onChange={updateField}
                required
              >
                <option value="">Select wallpaper type</option>
                {collections.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="wallpapers-form-field">
              <label className="wallpapers-form-label">
                Which Room?
              </label>

              <select
                className="wallpapers-form-input"
                name="room"
                value={formData.room}
                onChange={updateField}
                required
              >
                <option value="">Select your room</option>
                <option value="Living Room">Living Room</option>
                <option value="Bedroom">Bedroom</option>
                <option value="Dining Room">Dining Room</option>
                <option value="Office">Office</option>
                <option value="Commercial Space">Commercial Space</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {formMessage && (
              <div className="wallpapers-form-message">
                {formMessage}
              </div>
            )}

            <button
              className="wallpapers-submit-button"
              type="submit"
            >
              Request Catalogue on WhatsApp →
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}

export default Wallpapers;
