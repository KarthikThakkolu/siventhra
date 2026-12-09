
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WoodenBlinds.css";

const materialOptions = [
    {
        name: "Natural Basswood",
        rate: 650,
        description: "Premium natural wood with an elegant grain finish.",
        tag: "Premium",
    },
    {
        name: "Faux Wood",
        rate: 420,
        description: "Wood-look finish with easy maintenance.",
        tag: "Popular",
    },
    {
        name: "Bamboo Blinds",
        rate: 350,
        description: "Natural texture for warm, relaxed interiors.",
        tag: "Natural",
    },
];

const qualityOptions = [
    { name: "Standard", multiplier: 1 },
    { name: "Premium", multiplier: 1.15 },
    { name: "Luxury", multiplier: 1.3 },
];

const slatOptions = [
    { name: "25 mm", description: "Slim and subtle appearance" },
    { name: "35 mm", description: "Balanced modern appearance" },
    { name: "50 mm", description: "Bold and classic appearance" },
];

const colourOptions = [
    { name: "Natural Oak", value: "#bd9564" },
    { name: "Walnut", value: "#70452e" },
    { name: "Dark Walnut", value: "#493023" },
    { name: "White", value: "#f0eee7" },
    { name: "Ivory", value: "#e8ddc4" },
    { name: "Grey", value: "#999894" },
];

const finishOptions = [
    "Natural Wood Grain",
    "Matte Finish",
    "Gloss Finish",
    "Textured Finish",
];

const initialForm = {
    name: "",
    phone: "",
    city: "",
    message: "",
};

function WoodenBlinds() {
    const navigate = useNavigate();

    const [material, setMaterial] = useState("Natural Basswood");
    const [quality, setQuality] = useState("Premium");
    const [slatSize, setSlatSize] = useState("50 mm");
    const [colour, setColour] = useState("Natural Oak");
    const [finish, setFinish] = useState("Natural Wood Grain");

    const [width, setWidth] = useState("4");
    const [height, setHeight] = useState("5");
    const [quantity, setQuantity] = useState("1");

    const [operation, setOperation] = useState("Manual Chain");
    const [mounting, setMounting] = useState("Inside Mount");
    const [motorized, setMotorized] = useState(false);
    const [valance, setValance] = useState(true);
    const [installation, setInstallation] = useState(true);

    const [form, setForm] = useState(initialForm);
    const [formError, setFormError] = useState("");

    const selectedMaterial = materialOptions.find(
        (item) => item.name === material
    );

    const selectedQuality = qualityOptions.find(
        (item) => item.name === quality
    );

    const calculation = useMemo(() => {
        const safeWidth = Math.max(Number(width) || 0, 0);
        const safeHeight = Math.max(Number(height) || 0, 0);
        const safeQuantity = Math.max(
            Math.floor(Number(quantity) || 0),
            0
        );

        const areaPerBlind = safeWidth * safeHeight;
        const totalArea = areaPerBlind * safeQuantity;

        const materialRate = selectedMaterial?.rate || 0;
        const qualityMultiplier = selectedQuality?.multiplier || 1;

        const materialCost =
            totalArea * materialRate * qualityMultiplier;

        const motorCost = motorized ? 6500 * safeQuantity : 0;
        const valanceCost = valance ? 750 * safeQuantity : 0;
        const installationCost = installation ? 350 * safeQuantity : 0;

        const subtotal =
            materialCost +
            motorCost +
            valanceCost +
            installationCost;

        const transportCost =
            form.city.trim().toLowerCase() &&
                form.city.trim().toLowerCase() !== "nellore"
                ? 500
                : 0;

        const total = subtotal + transportCost;

        return {
            areaPerBlind,
            totalArea,
            quantity: safeQuantity,
            materialRate,
            materialCost,
            motorCost,
            valanceCost,
            installationCost,
            transportCost,
            subtotal,
            total,
        };
    }, [
        width,
        height,
        quantity,
        selectedMaterial,
        selectedQuality,
        motorized,
        valance,
        installation,
        form.city,
    ]);

    const formatPrice = (amount) =>
        `₹${Math.round(amount).toLocaleString("en-IN")}`;

    const updateForm = (event) => {
        const { name, value } = event.target;
        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleReset = () => {
        setMaterial("Natural Basswood");
        setQuality("Premium");
        setSlatSize("50 mm");
        setColour("Natural Oak");
        setFinish("Natural Wood Grain");
        setWidth("4");
        setHeight("5");
        setQuantity("1");
        setOperation("Manual Chain");
        setMounting("Inside Mount");
        setMotorized(false);
        setValance(true);
        setInstallation(true);
        setForm(initialForm);
        setFormError("");
    };

    const handleWhatsApp = () => {
        if (!form.name.trim()) {
            setFormError("Please enter your name.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
            setFormError("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (!form.city.trim()) {
            setFormError("Please enter your city or district.");
            return;
        }

        if (
            calculation.totalArea <= 0 ||
            calculation.quantity <= 0
        ) {
            setFormError("Please enter valid blind measurements and quantity.");
            return;
        }

        setFormError("");

        const message = `
*WOODEN BLINDS ENQUIRY - SIVENTHRA INTERIOR & DECORS*

*Customer Details*
Name: ${form.name}
Phone: ${form.phone}
City / District: ${form.city}

*Product Details*
Material: ${material}
Quality: ${quality}
Slat Size: ${slatSize}
Colour: ${colour}
Finish: ${finish}

*Measurements*
Width: ${width} ft
Height: ${height} ft
Quantity: ${quantity}
Total Area: ${calculation.totalArea.toFixed(2)} sq.ft.

*Configuration*
Operation: ${motorized ? "Motorized" : operation}
Mounting: ${mounting}
Valance: ${valance ? "Included" : "Not Included"}
Installation: ${installation ? "Included" : "Not Included"}

*Estimated Price*
Material: ${formatPrice(calculation.materialCost)}
Motorization: ${formatPrice(calculation.motorCost)}
Valance: ${formatPrice(calculation.valanceCost)}
Installation: ${formatPrice(calculation.installationCost)}
Transport: ${formatPrice(calculation.transportCost)}
*Estimated Total: ${formatPrice(calculation.total)}*

Additional Message: ${form.message || "None"}

Please contact me with the final quotation.
Siventhra Interior & Decors
Creative Spaces, Happy Faces.
`;

        const whatsappURL = `https://wa.me/916383431936?text=${encodeURIComponent(
            message
        )}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="wooden-page">
            <section className="wooden-hero">
                <div className="wooden-hero-overlay"></div>

                <div className="wooden-container wooden-hero-content">
                    <div className="wooden-hero-copy">
                        <div className="wooden-eyebrow">
                            <span className="wooden-eyebrow-line"></span>
                            NATURAL ELEGANCE
                        </div>

                        <h1 className="wooden-hero-title">
                            Bring Nature
                            <span className="wooden-title-accent">
                                Into Your Space
                            </span>
                        </h1>

                        <p className="wooden-hero-description">
                            Discover the timeless beauty of wooden blinds.
                            Add warmth, privacy and refined character to
                            your interiors with carefully selected finishes.
                        </p>

                        <div className="wooden-hero-actions">
                            <button
                                className="wooden-primary-button"
                                onClick={() =>
                                    document
                                        .getElementById("wooden-calculator")
                                        ?.scrollIntoView({ behavior: "smooth" })
                                }
                            >
                                Explore Your Price
                                <span className="wooden-button-arrow">↗</span>
                            </button>

                            <button
                                className="wooden-outline-button"
                                onClick={() => navigate("/contact")}
                            >
                                Talk to Our Team
                            </button>
                        </div>

                        <div className="wooden-hero-highlights">
                            <div className="wooden-highlight-item">
                                <strong className="wooden-highlight-number">01</strong>
                                <span className="wooden-highlight-label">
                                    Natural Beauty
                                </span>
                            </div>

                            <div className="wooden-highlight-item">
                                <strong className="wooden-highlight-number">02</strong>
                                <span className="wooden-highlight-label">
                                    Light Control
                                </span>
                            </div>

                            <div className="wooden-highlight-item">
                                <strong className="wooden-highlight-number">03</strong>
                                <span className="wooden-highlight-label">
                                    Custom Fit
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="wooden-hero-visual">
                        <div className="wooden-hero-image-frame">
                            <div className="wooden-hero-image"></div>
                        </div>

                        <div className="wooden-hero-image-caption">
                            <span className="wooden-caption-line"></span>
                            <span>Designed around your lifestyle</span>
                        </div>
                    </div>
                </div>

                <div className="wooden-hero-bottom">
                    <span>WOODEN BLINDS COLLECTION</span>
                    <span className="wooden-hero-bottom-dot"></span>
                    <span>SIVENTHRA INTERIOR & DECORS</span>
                </div>
            </section>

            <section className="wooden-intro wooden-section">
                <div className="wooden-container wooden-intro-grid">
                    <div className="wooden-section-heading">
                        <span className="wooden-section-kicker">
                            TIMELESS WINDOW DESIGN
                        </span>
                        <h2 className="wooden-section-title">
                            A natural touch.
                            <span> A beautiful difference.</span>
                        </h2>
                    </div>

                    <div className="wooden-intro-content">
                        <p className="wooden-body-copy">
                            Wooden blinds bring together the warmth of natural
                            textures and the practicality of modern window
                            coverings. Adjust the slats to manage daylight,
                            privacy and the atmosphere of your room.
                        </p>

                        <div className="wooden-intro-stats">
                            <div className="wooden-intro-stat">
                                <strong>Custom</strong>
                                <span>Made to measure</span>
                            </div>

                            <div className="wooden-intro-stat">
                                <strong>Elegant</strong>
                                <span>Natural appearance</span>
                            </div>

                            <div className="wooden-intro-stat">
                                <strong>Flexible</strong>
                                <span>Light and privacy control</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="wooden-benefits wooden-section">
                <div className="wooden-container">
                    <div className="wooden-centered-heading">
                        <span className="wooden-section-kicker">
                            WHY CHOOSE WOODEN BLINDS
                        </span>
                        <h2 className="wooden-section-title">
                            Everyday comfort, naturally refined.
                        </h2>
                        <p className="wooden-section-description">
                            Thoughtful details that make your windows look
                            beautiful and work better.
                        </p>
                    </div>

                    <div className="wooden-benefit-grid">
                        <div className="wooden-benefit-card">
                            <div className="wooden-benefit-icon">✧</div>
                            <h3 className="wooden-card-title">Natural Appearance</h3>
                            <p className="wooden-card-description">
                                Warm wood-inspired textures that complement
                                contemporary and traditional interiors.
                            </p>
                        </div>

                        <div className="wooden-benefit-card">
                            <div className="wooden-benefit-icon">◉</div>
                            <h3 className="wooden-card-title">Light Adjustment</h3>
                            <p className="wooden-card-description">
                                Tilt the slats to manage incoming daylight
                                and create a comfortable atmosphere.
                            </p>
                        </div>

                        <div className="wooden-benefit-card">
                            <div className="wooden-benefit-icon">⌂</div>
                            <h3 className="wooden-card-title">Privacy Control</h3>
                            <p className="wooden-card-description">
                                Adjust the slats to suit your privacy needs
                                throughout the day.
                            </p>
                        </div>

                        <div className="wooden-benefit-card">
                            <div className="wooden-benefit-icon">◇</div>
                            <h3 className="wooden-card-title">Custom Finishes</h3>
                            <p className="wooden-card-description">
                                Choose colours, slat widths and finishes
                                to match your interior design.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="wooden-materials wooden-section">
                <div className="wooden-container">
                    <div className="wooden-section-header">
                        <div>
                            <span className="wooden-section-kicker">
                                MATERIAL COLLECTION
                            </span>
                            <h2 className="wooden-section-title">
                                Choose your material.
                            </h2>
                        </div>

                        <p className="wooden-section-description">
                            Select the material that suits your design,
                            budget and preferred appearance.
                        </p>
                    </div>

                    <div className="wooden-material-grid">
                        <div className="wooden-material-card">
                            <div className="wooden-material-image wooden-material-basswood"></div>
                            <div className="wooden-material-content">
                                <span className="wooden-material-tag">PREMIUM</span>
                                <h3 className="wooden-card-title">Natural Basswood</h3>
                                <p className="wooden-card-description">
                                    A refined natural wood look with beautiful
                                    grain patterns and a premium finish.
                                </p>
                                <button
                                    className="wooden-text-button"
                                    onClick={() => {
                                        setMaterial("Natural Basswood");
                                        document
                                            .getElementById("wooden-calculator")
                                            ?.scrollIntoView({ behavior: "smooth" });
                                    }}
                                >
                                    Select Material <span>↗</span>
                                </button>
                            </div>
                        </div>

                        <div className="wooden-material-card">
                            <div className="wooden-material-image wooden-material-faux"></div>
                            <div className="wooden-material-content">
                                <span className="wooden-material-tag">POPULAR</span>
                                <h3 className="wooden-card-title">Faux Wood</h3>
                                <p className="wooden-card-description">
                                    A practical wood-inspired option with
                                    a clean and consistent appearance.
                                </p>
                                <button
                                    className="wooden-text-button"
                                    onClick={() => {
                                        setMaterial("Faux Wood");
                                        document
                                            .getElementById("wooden-calculator")
                                            ?.scrollIntoView({ behavior: "smooth" });
                                    }}
                                >
                                    Select Material <span>↗</span>
                                </button>
                            </div>
                        </div>

                        <div className="wooden-material-card">
                            <div className="wooden-material-image wooden-material-bamboo"></div>
                            <div className="wooden-material-content">
                                <span className="wooden-material-tag">NATURAL</span>
                                <h3 className="wooden-card-title">Bamboo Blinds</h3>
                                <p className="wooden-card-description">
                                    Bring a relaxed, organic character to
                                    your interiors with natural bamboo textures.
                                </p>
                                <button
                                    className="wooden-text-button"
                                    onClick={() => {
                                        setMaterial("Bamboo Blinds");
                                        document
                                            .getElementById("wooden-calculator")
                                            ?.scrollIntoView({ behavior: "smooth" });
                                    }}
                                >
                                    Select Material <span>↗</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                className="wooden-calculator-section wooden-section"
                id="wooden-calculator"
            >
                <div className="wooden-container">
                    <div className="wooden-centered-heading wooden-calculator-heading">
                        <span className="wooden-section-kicker">
                            PERSONALISE YOUR BLINDS
                        </span>
                        <h2 className="wooden-section-title">
                            Build your wooden blinds.
                        </h2>
                        <p className="wooden-section-description">
                            Select your preferences, enter your measurements
                            and get an instant estimated price.
                        </p>
                    </div>

                    <div className="wooden-calculator-layout">
                        <div className="wooden-calculator-main">
                            <section className="wooden-step-card">
                                <div className="wooden-step-heading">
                                    <span className="wooden-step-number">01</span>
                                    <div className="wooden-step-heading-copy">
                                        <h3 className="wooden-step-title">
                                            Select Material
                                        </h3>
                                        <p className="wooden-step-description">
                                            Choose the material for your window blinds.
                                        </p>
                                    </div>
                                </div>

                                <div className="wooden-option-grid wooden-material-options">
                                    {materialOptions.map((item) => (
                                        <button
                                            key={item.name}
                                            type="button"
                                            className={`wooden-select-card ${material === item.name ? "wooden-selected" : ""
                                                }`}
                                            onClick={() => setMaterial(item.name)}
                                        >
                                            <span className="wooden-option-tag">{item.tag}</span>
                                            <span className="wooden-option-name">
                                                {item.name}
                                            </span>
                                            <span className="wooden-option-description">
                                                {item.description}
                                            </span>
                                            <span className="wooden-option-rate">
                                                ₹{item.rate} / sq.ft.
                                            </span>
                                            <span className="wooden-option-check">
                                                {material === item.name ? "✓" : "+"}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </section>

                            <section className="wooden-step-card">
                                <div className="wooden-step-heading">
                                    <span className="wooden-step-number">02</span>
                                    <div className="wooden-step-heading-copy">
                                        <h3 className="wooden-step-title">
                                            Choose Quality & Slat Size
                                        </h3>
                                        <p className="wooden-step-description">
                                            Select the quality level and slat width.
                                        </p>
                                    </div>
                                </div>

                                <div className="wooden-field-group">
                                    <span className="wooden-field-label">
                                        Quality Selection
                                    </span>

                                    <div className="wooden-choice-row">
                                        {qualityOptions.map((item) => (
                                            <button
                                                key={item.name}
                                                type="button"
                                                className={`wooden-choice-button ${quality === item.name ? "wooden-choice-active" : ""
                                                    }`}
                                                onClick={() => setQuality(item.name)}
                                            >
                                                {item.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="wooden-field-group">
                                    <span className="wooden-field-label">
                                        Slat Width
                                    </span>

                                    <div className="wooden-slat-grid">
                                        {slatOptions.map((item) => (
                                            <button
                                                key={item.name}
                                                type="button"
                                                className={`wooden-slat-card ${slatSize === item.name ? "wooden-selected" : ""
                                                    }`}
                                                onClick={() => setSlatSize(item.name)}
                                            >
                                                <span className="wooden-slat-visual">
                                                    <span className="wooden-slat-line"></span>
                                                    <span className="wooden-slat-line"></span>
                                                    <span className="wooden-slat-line"></span>
                                                </span>
                                                <strong className="wooden-slat-name">
                                                    {item.name}
                                                </strong>
                                                <span className="wooden-slat-description">
                                                    {item.description}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <section className="wooden-step-card">
                                <div className="wooden-step-heading">
                                    <span className="wooden-step-number">03</span>
                                    <div className="wooden-step-heading-copy">
                                        <h3 className="wooden-step-title">
                                            Colour & Finish
                                        </h3>
                                        <p className="wooden-step-description">
                                            Match your blinds with your interior palette.
                                        </p>
                                    </div>
                                </div>

                                <div className="wooden-field-group">
                                    <span className="wooden-field-label">
                                        Choose Colour
                                    </span>

                                    <div className="wooden-colour-grid">
                                        {colourOptions.map((item) => (
                                            <button
                                                key={item.name}
                                                type="button"
                                                className={`wooden-colour-option ${colour === item.name ? "wooden-colour-active" : ""
                                                    }`}
                                                onClick={() => setColour(item.name)}
                                            >
                                                <span
                                                    className="wooden-colour-swatch"
                                                    style={{ backgroundColor: item.value }}
                                                ></span>
                                                <span className="wooden-colour-name">
                                                    {item.name}
                                                </span>
                                                {colour === item.name && (
                                                    <span className="wooden-colour-check">✓</span>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="wooden-field-group">
                                    <span className="wooden-field-label">
                                        Finish Type
                                    </span>

                                    <div className="wooden-choice-row wooden-finish-row">
                                        {finishOptions.map((item) => (
                                            <button
                                                key={item}
                                                type="button"
                                                className={`wooden-choice-button ${finish === item ? "wooden-choice-active" : ""
                                                    }`}
                                                onClick={() => setFinish(item)}
                                            >
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <section className="wooden-step-card">
                                <div className="wooden-step-heading">
                                    <span className="wooden-step-number">04</span>
                                    <div className="wooden-step-heading-copy">
                                        <h3 className="wooden-step-title">
                                            Enter Measurements
                                        </h3>
                                        <p className="wooden-step-description">
                                            Enter each window's width and height in feet.
                                        </p>
                                    </div>
                                </div>

                                <div className="wooden-measurement-grid">
                                    <div className="wooden-input-group">
                                        <label className="wooden-field-label" htmlFor="wooden-width">
                                            Width (Feet)
                                        </label>
                                        <input
                                            className="wooden-input"
                                            id="wooden-width"
                                            type="number"
                                            min="0"
                                            step="0.1"
                                            value={width}
                                            onChange={(event) => setWidth(event.target.value)}
                                            placeholder="Enter width"
                                        />
                                    </div>

                                    <div className="wooden-input-group">
                                        <label className="wooden-field-label" htmlFor="wooden-height">
                                            Height (Feet)
                                        </label>
                                        <input
                                            className="wooden-input"
                                            id="wooden-height"
                                            type="number"
                                            min="0"
                                            step="0.1"
                                            value={height}
                                            onChange={(event) => setHeight(event.target.value)}
                                            placeholder="Enter height"
                                        />
                                    </div>

                                    <div className="wooden-input-group">
                                        <label className="wooden-field-label" htmlFor="wooden-quantity">
                                            Number of Blinds
                                        </label>
                                        <input
                                            className="wooden-input"
                                            id="wooden-quantity"
                                            type="number"
                                            min="1"
                                            step="1"
                                            value={quantity}
                                            onChange={(event) => setQuantity(event.target.value)}
                                            placeholder="Quantity"
                                        />
                                    </div>
                                </div>

                                <div className="wooden-area-result">
                                    <span className="wooden-area-icon">▦</span>
                                    <div className="wooden-area-copy">
                                        <span className="wooden-area-label">
                                            Total Measurement
                                        </span>
                                        <strong className="wooden-area-value">
                                            {calculation.totalArea.toFixed(2)} sq.ft.
                                        </strong>
                                    </div>
                                    <span className="wooden-area-note">
                                        Live calculation
                                    </span>
                                </div>
                            </section>

                            <section className="wooden-step-card">
                                <div className="wooden-step-heading">
                                    <span className="wooden-step-number">05</span>
                                    <div className="wooden-step-heading-copy">
                                        <h3 className="wooden-step-title">
                                            Operation & Mounting
                                        </h3>
                                        <p className="wooden-step-description">
                                            Choose how you want to operate and install your blinds.
                                        </p>
                                    </div>
                                </div>

                                <div className="wooden-field-group">
                                    <span className="wooden-field-label">
                                        Operating System
                                    </span>

                                    <div className="wooden-operation-grid">
                                        <button
                                            type="button"
                                            className={`wooden-operation-card ${!motorized ? "wooden-selected" : ""
                                                }`}
                                            onClick={() => {
                                                setMotorized(false);
                                                setOperation("Manual Chain");
                                            }}
                                        >
                                            <span className="wooden-operation-icon">↕</span>
                                            <strong>Manual Chain</strong>
                                            <span>Simple manual operation</span>
                                        </button>

                                        <button
                                            type="button"
                                            className={`wooden-operation-card ${motorized ? "wooden-selected" : ""
                                                }`}
                                            onClick={() => {
                                                setMotorized(true);
                                                setOperation("Motorized");
                                            }}
                                        >
                                            <span className="wooden-operation-icon">⌁</span>
                                            <strong>Motorized</strong>
                                            <span>Convenient powered operation</span>
                                            <small>Additional ₹6,500 / blind</small>
                                        </button>
                                    </div>
                                </div>

                                <div className="wooden-field-group">
                                    <span className="wooden-field-label">
                                        Mounting Type
                                    </span>

                                    <div className="wooden-choice-row">
                                        {["Inside Mount", "Outside Mount"].map((item) => (
                                            <button
                                                key={item}
                                                type="button"
                                                className={`wooden-choice-button ${mounting === item ? "wooden-choice-active" : ""
                                                    }`}
                                                onClick={() => setMounting(item)}
                                            >
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            <section className="wooden-step-card">
                                <div className="wooden-step-heading">
                                    <span className="wooden-step-number">06</span>
                                    <div className="wooden-step-heading-copy">
                                        <h3 className="wooden-step-title">
                                            Accessories & Installation
                                        </h3>
                                        <p className="wooden-step-description">
                                            Add the finishing details to your selection.
                                        </p>
                                    </div>
                                </div>

                                <div className="wooden-addons-grid">
                                    <label
                                        className={`wooden-addon-card ${valance ? "wooden-addon-active" : ""
                                            }`}
                                    >
                                        <input
                                            className="wooden-checkbox"
                                            type="checkbox"
                                            checked={valance}
                                            onChange={(event) => setValance(event.target.checked)}
                                        />

                                        <span className="wooden-addon-check">✓</span>

                                        <span className="wooden-addon-content">
                                            <strong className="wooden-addon-title">
                                                Decorative Valance
                                            </strong>
                                            <span className="wooden-addon-description">
                                                Neat top finishing for your blinds.
                                            </span>
                                            <small className="wooden-addon-price">
                                                ₹750 / blind
                                            </small>
                                        </span>
                                    </label>

                                    <label
                                        className={`wooden-addon-card ${installation ? "wooden-addon-active" : ""
                                            }`}
                                    >
                                        <input
                                            className="wooden-checkbox"
                                            type="checkbox"
                                            checked={installation}
                                            onChange={(event) =>
                                                setInstallation(event.target.checked)
                                            }
                                        />

                                        <span className="wooden-addon-check">✓</span>

                                        <span className="wooden-addon-content">
                                            <strong className="wooden-addon-title">
                                                Professional Installation
                                            </strong>
                                            <span className="wooden-addon-description">
                                                Installation support at your location.
                                            </span>
                                            <small className="wooden-addon-price">
                                                ₹350 / blind
                                            </small>
                                        </span>
                                    </label>
                                </div>
                            </section>

                            <section className="wooden-step-card wooden-contact-card">
                                <div className="wooden-step-heading">
                                    <span className="wooden-step-number">07</span>
                                    <div className="wooden-step-heading-copy">
                                        <h3 className="wooden-step-title">
                                            Your Contact Details
                                        </h3>
                                        <p className="wooden-step-description">
                                            Share your details to receive a personalised quotation.
                                        </p>
                                    </div>
                                </div>

                                <div className="wooden-contact-grid">
                                    <div className="wooden-input-group">
                                        <label className="wooden-field-label" htmlFor="wooden-name">
                                            Your Name
                                        </label>
                                        <input
                                            className="wooden-input"
                                            id="wooden-name"
                                            name="name"
                                            value={form.name}
                                            onChange={updateForm}
                                            placeholder="Enter your name"
                                        />
                                    </div>

                                    <div className="wooden-input-group">
                                        <label className="wooden-field-label" htmlFor="wooden-phone">
                                            Mobile Number
                                        </label>
                                        <input
                                            className="wooden-input"
                                            id="wooden-phone"
                                            name="phone"
                                            type="tel"
                                            maxLength="10"
                                            value={form.phone}
                                            onChange={updateForm}
                                            placeholder="10-digit mobile number"
                                        />
                                    </div>

                                    <div className="wooden-input-group wooden-contact-full">
                                        <label className="wooden-field-label" htmlFor="wooden-city">
                                            City / District
                                        </label>
                                        <input
                                            className="wooden-input"
                                            id="wooden-city"
                                            name="city"
                                            value={form.city}
                                            onChange={updateForm}
                                            placeholder="Example: Nellore"
                                        />
                                    </div>

                                    <div className="wooden-input-group wooden-contact-full">
                                        <label className="wooden-field-label" htmlFor="wooden-message">
                                            Additional Requirements
                                        </label>
                                        <textarea
                                            className="wooden-textarea"
                                            id="wooden-message"
                                            name="message"
                                            value={form.message}
                                            onChange={updateForm}
                                            placeholder="Tell us about your window or design requirements..."
                                            rows="4"
                                        ></textarea>
                                    </div>
                                </div>

                                {formError && (
                                    <div className="wooden-form-error">
                                        {formError}
                                    </div>
                                )}

                                <button
                                    type="button"
                                    className="wooden-whatsapp-button"
                                    onClick={handleWhatsApp}
                                >
                                    Send Enquiry on WhatsApp
                                    <span className="wooden-button-arrow">↗</span>
                                </button>

                                <p className="wooden-contact-note">
                                    Our team will contact you to confirm measurements,
                                    material availability and the final quotation.
                                </p>
                            </section>
                        </div>

                        <aside className="wooden-summary-column">
                            <div className="wooden-summary-card">
                                <div className="wooden-summary-top">
                                    <span className="wooden-summary-kicker">
                                        YOUR ESTIMATE
                                    </span>
                                    <h3 className="wooden-summary-title">
                                        Price Summary
                                    </h3>
                                    <p className="wooden-summary-description">
                                        Your estimated wooden blinds configuration.
                                    </p>
                                </div>

                                <div className="wooden-summary-product">
                                    <div className="wooden-summary-product-image"></div>
                                    <div className="wooden-summary-product-copy">
                                        <strong>Wooden Blinds</strong>
                                        <span>{material}</span>
                                        <span>{quality} Quality</span>
                                    </div>
                                </div>

                                <div className="wooden-summary-details">
                                    <div className="wooden-summary-row">
                                        <span>Slat Size</span>
                                        <strong>{slatSize}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Colour</span>
                                        <strong>{colour}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Finish</span>
                                        <strong>{finish}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Dimensions</span>
                                        <strong>{width} × {height} ft</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Quantity</span>
                                        <strong>{calculation.quantity}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Total Area</span>
                                        <strong>{calculation.totalArea.toFixed(2)} sq.ft.</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Operation</span>
                                        <strong>{motorized ? "Motorized" : operation}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Mounting</span>
                                        <strong>{mounting}</strong>
                                    </div>
                                </div>

                                <div className="wooden-summary-costs">
                                    <div className="wooden-summary-row">
                                        <span>Material Cost</span>
                                        <strong>{formatPrice(calculation.materialCost)}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Motorization</span>
                                        <strong>{formatPrice(calculation.motorCost)}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Valance</span>
                                        <strong>{formatPrice(calculation.valanceCost)}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Installation</span>
                                        <strong>{formatPrice(calculation.installationCost)}</strong>
                                    </div>
                                    <div className="wooden-summary-row">
                                        <span>Transport Estimate</span>
                                        <strong>{formatPrice(calculation.transportCost)}</strong>
                                    </div>
                                </div>

                                <div className="wooden-summary-total">
                                    <span>Estimated Total</span>
                                    <strong>{formatPrice(calculation.total)}</strong>
                                    <small>Final price confirmed after site measurement.</small>
                                </div>

                                <button
                                    type="button"
                                    className="wooden-summary-reset"
                                    onClick={handleReset}
                                >
                                    ↺ Reset Configuration
                                </button>

                                <div className="wooden-summary-assurance">
                                    <span className="wooden-assurance-icon">✓</span>
                                    <span>Custom measurements and professional support.</span>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="wooden-process wooden-section">
                <div className="wooden-container">
                    <div className="wooden-centered-heading">
                        <span className="wooden-section-kicker">
                            SIMPLE FROM START TO FINISH
                        </span>
                        <h2 className="wooden-section-title">
                            Your window transformation in four steps.
                        </h2>
                    </div>

                    <div className="wooden-process-grid">
                        <div className="wooden-process-item">
                            <span className="wooden-process-number">01</span>
                            <h3>Share Requirements</h3>
                            <p>Tell us your preferred material, colour and design.</p>
                        </div>

                        <div className="wooden-process-item">
                            <span className="wooden-process-number">02</span>
                            <h3>Measurement</h3>
                            <p>Confirm the window measurements and fitting details.</p>
                        </div>

                        <div className="wooden-process-item">
                            <span className="wooden-process-number">03</span>
                            <h3>Customisation</h3>
                            <p>Your selected blinds are prepared to suit your space.</p>
                        </div>

                        <div className="wooden-process-item">
                            <span className="wooden-process-number">04</span>
                            <h3>Installation</h3>
                            <p>Complete your windows with professional fitting support.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="wooden-cta-section">
                <div className="wooden-container wooden-cta-content">
                    <div>
                        <span className="wooden-section-kicker">
                            SIVENTHRA INTERIOR & DECORS
                        </span>
                        <h2 className="wooden-cta-title">
                            Let your windows make a statement.
                        </h2>
                        <p className="wooden-cta-description">
                            Find the right wooden blinds for your home or workspace.
                            Our team is ready to help you choose.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="wooden-cta-button"
                        onClick={() => navigate("/contact")}
                    >
                        Contact Our Team
                        <span className="wooden-button-arrow">↗</span>
                    </button>
                </div>
            </section>
        </div>
    );
}

export default WoodenBlinds;
