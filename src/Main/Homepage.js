import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Homepage.css";

const slides = [
    {
        eyebrow: "SIVENTHRA INTERIOR & DECORS",
        title: "Spaces that feel\nbeautifully yours.",
        description:
            "Thoughtfully selected curtains, blinds, wallpapers and interior solutions to bring comfort and character into every corner.",
        image:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90",
        action: "Explore our collections",
        path: "/Pages/Curtains",
    },
    {
        eyebrow: "DESIGN YOUR EVERYDAY",
        title: "A little detail.\nA whole new feeling.",
        description:
            "Discover textures, light-filtering fabrics and contemporary finishes that make your home feel complete.",
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90",
        action: "Discover wallpapers",
        path: "/Pages/Wallpapers",
    },
    {
        eyebrow: "COMFORT MEETS STYLE",
        title: "Make room\nfor better living.",
        description:
            "From elegant window treatments to practical home solutions, find the right finish for your space.",
        image:
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=90",
        action: "Explore blinds",
        path: "/Pages/BlindsPage",
    },
];

const collections = [
    {
        number: "01",
        title: "Curtains & Drapes",
        category: "SOFT FURNISHINGS",
        description:
            "Sheers, blackout curtains and custom drapes that bring warmth, privacy and personality to your windows.",
        image:
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
        path: "/Pages/CurtainExplorer",
        link: "Explore curtains",
    },
    {
        number: "02",
        title: "Designer Blinds",
        category: "WINDOW SOLUTIONS",
        description:
            "Roller, zebra, Roman and more—beautiful light control with a clean, contemporary finish.",
        image:
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
        path: "/Pages/BlindsPage",
        link: "Explore blinds",
    },
    {
        number: "03",
        title: "Wallpapers",
        category: "WALL FINISHES",
        description:
            "Give your walls a new identity with refined patterns, textures and statement designs.",
        image:
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
        path: "/Pages/Wallpapers",
        link: "Explore wallpapers",
    },
    {
        number: "04",
        title: "Ceiling Hangers",
        category: "SMART HOME DETAILS",
        description:
            "Practical ceiling-mounted drying solutions designed to keep everyday spaces organised.",
        image:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
        path: "/Pages/CeilingHangers",
        link: "Explore solutions",
    },
    {
        number: "05",
        title: "Mosquito Mesh",
        category: "COMFORT & PROTECTION",
        description:
            "Enjoy fresh air and natural light while adding a practical layer of protection to your windows and doors.",
        image:
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",
        path: "/Pages/MosquitoMesh",
        link: "Enquire now",
    },
    {
        number: "06",
        title: "Flooring",
        category: "MODERN FLOOR FINISHES",
        description:
            "Refresh your interiors with stylish, practical flooring options designed for everyday living.",
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
        path: "/Pages/Flooring",
        link: "Enquire now",
    },
    {
        number: "07",
        title: "Partitions",
        category: "SPACE & PRIVACY",
        description:
            "Create flexible zones and add privacy with attractive room divider and partition solutions.",
        image:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
        path: "/Pages/Partition",
        link: "Enquire now",
    },
];

const services = [
    {
        icon: "✦",
        title: "Custom Curtains",
        text: "Made-to-measure fabrics, tracks and stitching.",
        path: "/Pages/Curtains",
    },
    {
        icon: "◫",
        title: "Window Blinds",
        text: "Modern styles for light, privacy and comfort.",
        path: "/Pages/BlindsSection",
    },
    {
        icon: "▧",
        title: "Wall Treatments",
        text: "Wallpaper, panels and distinctive textures.",
        path: "/Pages/Wallpapers",
    },
    {
        icon: "⌂",
        title: "Interior Solutions",
        text: "Thoughtful finishing touches for your home.",
        path: "/orderrequest",
    },
];

const testimonials = [
    {
        quote:
            "The finish, fabric quality and installation were excellent. The team helped us choose exactly what suited our home.",
        name: "Happy Customer",
        place: "Residential project",
    },
    {
        quote:
            "A lovely range of designs and a smooth experience from selection to completion. Highly recommended.",
        name: "Happy Customer",
        place: "Interior styling project",
    },
    {
        quote:
            "Professional guidance and beautiful results. Our windows and living space look completely refreshed.",
        name: "Happy Customer",
        place: "Home improvement project",
    },
];

function Homepage() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [activeReview, setActiveReview] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveSlide((current) => (current + 1) % slides.length);
        }, 6000);

        return () => window.clearInterval(timer);
    }, []);

    const previousSlide = () => {
        setActiveSlide(
            (current) => (current - 1 + slides.length) % slides.length
        );
    };

    const nextSlide = () => {
        setActiveSlide((current) => (current + 1) % slides.length);
    };

    return (
        <main className="sv-homepage">

            {/* HERO CAROUSEL */}
            <section
                className="sv-hero"
                aria-label="Featured interior collections"
            >
                <div className="sv-hero-image-wrap">
                    {slides.map((slide, index) => (
                        <div
                            className={`sv-hero-slide ${activeSlide === index ? "is-active" : ""
                                }`}
                            key={slide.title}
                            style={{
                                backgroundImage: `url("${slide.image}")`,
                            }}
                            aria-hidden={activeSlide !== index}
                        />
                    ))}
                </div>

                <div className="sv-hero-overlay" />

                <div className="sv-hero-content">
                    <div className="sv-eyebrow sv-hero-eyebrow">
                        <span className="sv-eyebrow-line" />
                        {slides[activeSlide].eyebrow}
                    </div>

                    <h1 className="sv-hero-title">
                        {slides[activeSlide].title
                            .split("\n")
                            .map((line) => (
                                <span className="sv-hero-title-line" key={line}>
                                    {line}
                                </span>
                            ))}
                    </h1>

                    <p className="sv-hero-description">
                        {slides[activeSlide].description}
                    </p>

                    <div className="sv-hero-actions">
                        <Link
                            className="sv-button sv-button-light"
                            to={slides[activeSlide].path}
                        >
                            {slides[activeSlide].action}
                            <span className="sv-button-arrow">↗</span>
                        </Link>

                        <Link
                            className="sv-text-link sv-hero-secondary"
                            to="/contact"
                        >
                            Talk to our team <span>↗</span>
                        </Link>
                    </div>
                </div>

                <div className="sv-hero-bottom">
                    <div className="sv-hero-caption">
                        <span className="sv-hero-caption-number">
                            0{activeSlide + 1}
                        </span>
                        <span className="sv-hero-caption-divider" />
                        <span>CREATIVE SPACES, HAPPY FACES.</span>
                    </div>

                    <div className="sv-carousel-controls">
                        <button
                            className="sv-carousel-arrow"
                            type="button"
                            onClick={previousSlide}
                            aria-label="Previous slide"
                        >
                            ←
                        </button>

                        <div className="sv-carousel-dots">
                            {slides.map((slide, index) => (
                                <button
                                    className={`sv-carousel-dot ${activeSlide === index ? "is-active" : ""
                                        }`}
                                    type="button"
                                    key={slide.title}
                                    onClick={() => setActiveSlide(index)}
                                    aria-label={`Show slide ${index + 1}`}
                                    aria-current={
                                        activeSlide === index ? "true" : undefined
                                    }
                                />
                            ))}
                        </div>

                        <button
                            className="sv-carousel-arrow"
                            type="button"
                            onClick={nextSlide}
                            aria-label="Next slide"
                        >
                            →
                        </button>
                    </div>
                </div>

                <div className="sv-hero-side-label">
                    INTERIORS • DECORS • LIVING
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="sv-intro-section">


                <div className="sv-word-carousel" aria-label="Siventhra design values">
                    <div className="sv-word-track">
                        <span className="sv-word-item">STYLE</span>
                        <span className="sv-word-star">✦</span>
                        <span className="sv-word-item">COMFORT</span>
                        <span className="sv-word-star">✦</span>
                        <span className="sv-word-item">DESIGN</span>
                        <span className="sv-word-star">✦</span>
                        <span className="sv-word-item">MODERN</span>
                        <span className="sv-word-star">✦</span>
                        <span className="sv-word-item">STYLE</span>
                        <span className="sv-word-star">✦</span>
                        <span className="sv-word-item">COMFORT</span>
                        <span className="sv-word-star">✦</span>
                        <span className="sv-word-item">DESIGN</span>
                        <span className="sv-word-star">✦</span>
                        <span className="sv-word-item">MODERN</span>
                        <span className="sv-word-star">✦</span>
                    </div>
                </div>


                 <div className="sv-stat-strip">
                    <div className="sv-stat-item">
                        <strong className="sv-stat-value">
                            500<span className="sv-stat-suffix">+</span>
                        </strong>
                        <span className="sv-stat-label">Happy clients</span>
                    </div>

                    <div className="sv-stat-item">
                        <strong className="sv-stat-value">
                            30<span className="sv-stat-suffix">+</span>
                        </strong>
                        <span className="sv-stat-label">Design solutions</span>
                    </div>

                    <div className="sv-stat-item">
                        <strong className="sv-stat-value">
                            24<span className="sv-stat-suffix">/7</span>
                        </strong>
                        <span className="sv-stat-label">Customer support</span>
                    </div>

                    <div className="sv-stat-item">
                        <strong className="sv-stat-value">
                            5<span className="sv-stat-suffix">+</span>
                        </strong>
                        <span className="sv-stat-label">Years of experience</span>
                    </div>
                </div>



                <div className="sv-section-kicker">
                    <span className="sv-kicker-number">01</span>
                    <span className="sv-kicker-rule" />
                    <span>WELCOME TO SIVENTHRA</span>
                </div>

                <div className="sv-intro-grid">
                    <div className="sv-intro-heading-wrap">
                        <span className="sv-intro-overline">A MORE THOUGHTFUL WAY TO LIVE</span>
                        <h2 className="sv-intro-title">
                            Your space deserves
                            <span className="sv-intro-title-accent"> a thoughtful touch.</span>
                        </h2>
                        <span className="sv-intro-decor-line" />
                    </div>

                    <div className="sv-intro-copy">
                        <p className="sv-intro-description">
                            At Siventhra Interior & Decors, we believe the
                            right details can transform the way a space looks
                            and feels. Explore considered designs, practical
                            solutions and finishes for every style.
                        </p>

                        <Link className="sv-underlined-link" to="/about">
                            Discover our story <span>↗</span>
                        </Link>
                    </div>
                </div>

            </section>

            {/* PRODUCT COLLECTIONS */}
            <section className="sv-collections-section">
                <div className="sv-section-heading">
                    <div className="sv-section-kicker">
                        <span className="sv-kicker-number">02</span>
                        <span className="sv-kicker-rule" />
                        <span>EXPLORE OUR WORLD</span>
                    </div>

                    <div className="sv-heading-row">
                        <div className="sv-collections-heading-copy">
                            <span className="sv-collections-overline">CURATED FOR YOUR HOME</span>
                            <h2 className="sv-section-title">
                                Made to complement
                                <span className="sv-section-title-accent"> the way you live.</span>
                            </h2>
                        </div>

                        <p className="sv-section-description">
                            From beautiful window treatments to practical home upgrades,
                            discover thoughtful solutions for every corner of your space.
                        </p>
                    </div>
                </div>

                <div className="sv-collection-grid">
                    {collections.map((item) => (
                        <article
                            className="sv-collection-card"
                            key={item.number}
                        >
                            <Link
                                className="sv-collection-image-link"
                                to={item.path}
                                aria-label={`Explore ${item.title}`}
                            >
                                <img
                                    className="sv-collection-image"
                                    src={item.image}
                                    alt={item.title}
                                />

                                <span className="sv-collection-number">
                                    {item.number}
                                </span>

                                <span className="sv-collection-image-arrow">
                                    ↗
                                </span>
                            </Link>

                            <div className="sv-collection-content">
                                <span className="sv-card-category">
                                    {item.category}
                                </span>

                                <h3 className="sv-collection-title">
                                    {item.title}
                                </h3>

                                <p className="sv-collection-description">
                                    {item.description}
                                </p>

                                <Link className="sv-card-link" to={item.path}>
                                    {item.link} <span>↗</span>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="sv-collections-footer">
                    <span>DESIGN THAT FEELS LIKE YOU</span>

                    <Link className="sv-underlined-link" to="/orderrequest">
                        Request a consultation <span>↗</span>
                    </Link>
                </div>
            </section>

            {/* SERVICES */}
            <section className="sv-services-section">
                <div className="sv-services-visual">
                    <div className="sv-services-image-frame">
                        <img
                            className="sv-services-image"
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90"
                            alt="Warm contemporary living room with elegant interior finishes"
                        />
                        <div className="sv-services-image-shade" />
                        <div className="sv-image-top-label">
                            <span className="sv-image-top-dot" />
                            THOUGHTFUL INTERIORS
                        </div>
                        <div className="sv-image-note">
                            <span className="sv-image-note-mark">S.</span>
                            <span className="sv-image-note-copy">
                                <span className="sv-image-note-caption">THE SIVENTHRA TOUCH</span>
                                <span className="sv-image-note-text">
                                    Details make
                                    <br />
                                    the difference.
                                </span>
                            </span>
                            <span className="sv-image-note-arrow">↗</span>
                        </div>
                    </div>
                    <div className="sv-image-side-caption">
                        <span className="sv-image-side-number">01</span>
                        <span className="sv-image-side-rule" />
                        <span className="sv-image-side-text">STYLE • COMFORT • DETAIL</span>
                    </div>
                </div>

                <div className="sv-services-content">
                    <div className="sv-section-kicker sv-section-kicker-light">
                        <span className="sv-kicker-number">03</span>
                        <span className="sv-kicker-rule" />
                        <span>WHAT WE DO</span>
                    </div>

                    <h2 className="sv-services-title">
                        The finishing
                        <span>touch your home needs.</span>
                    </h2>

                    <p className="sv-services-intro">
                        From a single window to a complete room refresh,
                        we help bring your ideas together with carefully
                        chosen products and solutions.
                    </p>

                    <div className="sv-service-list">
                        {services.map((service) => (
                            <Link
                                className="sv-service-row"
                                to={service.path}
                                key={service.title}
                            >
                                <span className="sv-service-icon">
                                    {service.icon}
                                </span>

                                <span className="sv-service-copy">
                                    <strong className="sv-service-title">
                                        {service.title}
                                    </strong>

                                    <span className="sv-service-text">
                                        {service.text}
                                    </span>
                                </span>

                                <span className="sv-service-arrow">↗</span>
                            </Link>
                        ))}
                    </div>

                    <Link
                        className="sv-button sv-button-outline-light"
                        to="/orderrequest"
                    >
                        Start your project
                        <span className="sv-button-arrow">↗</span>
                    </Link>
                </div>
            </section>

            {/* BRAND PROMISE */}
            <section className="sv-quote-section">
                <div className="sv-section-kicker">
                    <span className="sv-kicker-number">04</span>
                    <span className="sv-kicker-rule" />
                    <span>THE SIVENTHRA PROMISE</span>
                </div>

                <div className="sv-quote-layout">
                    <div className="sv-quote-heading">
                        <span className="sv-quote-mark">“</span>

                        <h2 className="sv-quote-title">
                            Good design is not just seen.
                            <span> It is felt every day.</span>
                        </h2>
                    </div>

                    <div className="sv-quote-copy">
                        <p>
                            We bring together style, comfort and thoughtful
                            service to help you create spaces that feel
                            personal, welcoming and truly yours.
                        </p>

                        <Link className="sv-underlined-link" to="/about">
                            Why choose Siventhra <span>↗</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="sv-testimonials-section">
                <div className="sv-testimonial-top">
                    <div>
                        <div className="sv-section-kicker">
                            <span className="sv-kicker-number">05</span>
                            <span className="sv-kicker-rule" />
                            <span>KIND WORDS</span>
                        </div>

                        <h2 className="sv-testimonial-heading">
                            Experiences that
                            <span> speak for themselves.</span>
                        </h2>
                    </div>

                    <div className="sv-review-controls">
                        <button
                            className="sv-review-arrow"
                            type="button"
                            aria-label="Previous testimonial"
                            onClick={() =>
                                setActiveReview(
                                    (current) =>
                                        (current - 1 + testimonials.length) %
                                        testimonials.length
                                )
                            }
                        >
                            ←
                        </button>

                        <button
                            className="sv-review-arrow"
                            type="button"
                            aria-label="Next testimonial"
                            onClick={() =>
                                setActiveReview(
                                    (current) =>
                                        (current + 1) % testimonials.length
                                )
                            }
                        >
                            →
                        </button>
                    </div>
                </div>

                <div className="sv-testimonial-card">
                    <div
                        className="sv-testimonial-stars"
                        aria-label="Five out of five stars"
                    >
                        ★★★★★
                    </div>

                    <blockquote className="sv-testimonial-quote">
                        “{testimonials[activeReview].quote}”
                    </blockquote>

                    <div className="sv-testimonial-author">
                        <span className="sv-author-avatar">S</span>

                        <span className="sv-author-details">
                            <strong className="sv-author-name">
                                {testimonials[activeReview].name}
                            </strong>

                            <span className="sv-author-place">
                                {testimonials[activeReview].place}
                            </span>
                        </span>

                        <span className="sv-testimonial-count">
                            0{activeReview + 1} / 0{testimonials.length}
                        </span>
                    </div>
                </div>

                <Link
                    className="sv-underlined-link sv-feedback-link"
                    to="/Feedback"
                >
                    Share your experience <span>↗</span>
                </Link>
            </section>

            {/* CONTACT CTA */}
            <section className="sv-contact-section">
                <div className="sv-contact-background" />

                <div className="sv-contact-content">
                    <div className="sv-section-kicker sv-section-kicker-light">
                        <span className="sv-kicker-number">06</span>
                        <span className="sv-kicker-rule" />
                        <span>LET'S CREATE SOMETHING BEAUTIFUL</span>
                    </div>

                    <h2 className="sv-contact-title">
                        Your dream space
                        <span>starts with a conversation.</span>
                    </h2>

                    <p className="sv-contact-description">
                        Tell us what you have in mind. We’ll help you
                        explore the right products and possibilities
                        for your space.
                    </p>

                    <div className="sv-contact-actions">
                        <Link
                            className="sv-button sv-button-light"
                            to="/orderrequest"
                        >
                            Send an enquiry
                            <span className="sv-button-arrow">↗</span>
                        </Link>

                        <Link className="sv-contact-phone" to="/contact">
                            Contact Siventhra <span>↗</span>
                        </Link>
                    </div>
                </div>

                <div className="sv-contact-brand">SIVENTHRA</div>
            </section>
        </main>
    );
}

export default Homepage;