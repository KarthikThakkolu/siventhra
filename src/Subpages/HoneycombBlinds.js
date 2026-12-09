
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HoneycombBlinds.css";

const fabricOptions = [
    {
        name: "Light Filtering",
        rate: 280,
        tag: "Popular",
        description: "Softens sunlight while maintaining natural brightness.",
    },
    {
        name: "Semi Blackout",
        rate: 380,
        tag: "Premium",
        description: "Balances daylight and privacy for comfortable spaces.",
    },
    {
        name: "Full Blackout",
        rate: 480,
        tag: "Luxury",
        description: "Helps block incoming light for better room darkness.",
    },
];

const cellOptions = [
    {
        name: "Single Cell",
        rate: 1,
        description: "A clean, lightweight honeycomb structure.",
    },
    {
        name: "Double Cell",
        rate: 1.25,
        description: "An additional cellular layer for enhanced insulation.",
    },
];

const qualityOptions = [
    { name: "Standard", rate: 1 },
    { name: "Premium", rate: 1.15 },
    { name: "Luxury", rate: 1.3 },
];

const operationOptions = [
    "Standard Cord Control",
    "Cordless Operation",
    "Motorized Operation",
];

const mountingOptions = [
    "Inside Mount",
    "Outside Mount",
];

// const colourOptions = [
//     "Pure White",
//     "Ivory",
//     "Cream",
//     "Beige",
//     "Light Grey",
//     "Charcoal",
//     "Sand",
//     "Custom Colour",
// ];

const initialWindows = [
    { id: 1, width: "", height: "", quantity: 1 },
];

function HoneycombBlinds() {
    const navigate = useNavigate();

    const [fabric, setFabric] = useState("Light Filtering");
    const [cell, setCell] = useState("Single Cell");
    const [quality, setQuality] = useState("Standard");
    const [operation, setOperation] = useState("Standard Cord Control");
    const [mounting, setMounting] = useState("Inside Mount");
    const [colour, setColour] = useState("Pure White");

    const [windows, setWindows] = useState(initialWindows);

    const [installation, setInstallation] = useState(false);
    const [topDown, setTopDown] = useState(false);
    const [motor, setMotor] = useState(false);

    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [location, setLocation] = useState("");
    const [notes, setNotes] = useState("");

    const selectedFabric = fabricOptions.find(
        (item) => item.name === fabric
    );

    const selectedCell = cellOptions.find(
        (item) => item.name === cell
    );

    const selectedQuality = qualityOptions.find(
        (item) => item.name === quality
    );

    const calculations = useMemo(() => {
        const rate =
            selectedFabric.rate *
            selectedCell.rate *
            selectedQuality.rate;

        const windowDetails = windows.map((item) => {
            const width = Math.max(0, Number(item.width) || 0);
            const height = Math.max(0, Number(item.height) || 0);
            const quantity = Math.max(1, Number(item.quantity) || 1);

            const area = (width * height * quantity) / 144;

            return {
                ...item,
                area,
                amount: area * rate,
            };
        });

        const totalArea = windowDetails.reduce(
            (sum, item) => sum + item.area,
            0
        );

        const materialAmount = windowDetails.reduce(
            (sum, item) => sum + item.amount,
            0
        );

        const addonAmount =
            (installation ? 500 * windows.length : 0) +
            (topDown ? 1200 * windows.length : 0) +
            (motor ? 2500 * windows.length : 0);

        return {
            rate,
            windowDetails,
            totalArea,
            materialAmount,
            addonAmount,
            total: materialAmount + addonAmount,
        };
    }, [
        windows,
        selectedFabric,
        selectedCell,
        selectedQuality,
        installation,
        topDown,
        motor,
    ]);

    const formatPrice = (amount) =>
        `₹${Math.round(amount).toLocaleString("en-IN")}`;

    const addWindow = () => {
        setWindows((previous) => [
            ...previous,
            {
                id: Date.now() + Math.random(),
                width: "",
                height: "",
                quantity: 1,
            },
        ]);
    };

    const removeWindow = (id) => {
        if (windows.length === 1) return;

        setWindows((previous) =>
            previous.filter((item) => item.id !== id)
        );
    };

    const updateWindow = (id, field, value) => {
        setWindows((previous) =>
            previous.map((item) =>
                item.id === id
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    const handleOperation = (value) => {
        setOperation(value);
        setMotor(value === "Motorized Operation");
    };

    const handleMotor = (checked) => {
        setMotor(checked);

        if (checked) {
            setOperation("Motorized Operation");
        } else if (operation === "Motorized Operation") {
            setOperation("Standard Cord Control");
        }
    };

    const resetCalculator = () => {
        setFabric("Light Filtering");
        setCell("Single Cell");
        setQuality("Standard");
        setOperation("Standard Cord Control");
        setMounting("Inside Mount");
        setColour("Pure White");
        setWindows(initialWindows);
        setInstallation(false);
        setTopDown(false);
        setMotor(false);
        setCustomerName("");
        setPhone("");
        setLocation("");
        setNotes("");
    };

    const sendWhatsApp = () => {
        if (!customerName.trim()) {
            alert("Please enter your name.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(phone.trim())) {
            alert("Please enter a valid 10-digit Indian mobile number.");
            return;
        }

        if (calculations.totalArea <= 0) {
            alert("Please enter valid window measurements.");
            return;
        }

        const measurements = calculations.windowDetails
            .map(
                (item, index) =>
                    `Window ${index + 1}: ${item.width}" x ${item.height}", Quantity: ${item.quantity}, Area: ${item.area.toFixed(2)} sq.ft`
            )
            .join("\n");

        const message = `
*SIVENTHRA INTERIOR AND DECORS*
HONEYCOMB BLINDS ENQUIRY

CUSTOMER DETAILS
Name: ${customerName}
Phone: ${phone}
Location: ${location || "Not provided"}

PRODUCT CONFIGURATION
Fabric: ${fabric}
Cell Structure: ${cell}
Quality: ${quality}
Colour: ${colour}
Operation: ${operation}
Mounting: ${mounting}

WINDOW MEASUREMENTS
${measurements}

TOTAL AREA: ${calculations.totalArea.toFixed(2)} sq.ft

ADDITIONAL SERVICES
Professional Installation: ${installation ? "Yes" : "No"}
Top Down Bottom Up: ${topDown ? "Yes" : "No"}
Motorisation: ${motor ? "Yes" : "No"}

ESTIMATED MATERIAL AMOUNT: ${formatPrice(calculations.materialAmount)}
ADDITIONAL CHARGES: ${formatPrice(calculations.addonAmount)}
ESTIMATED TOTAL: ${formatPrice(calculations.total)}

Additional Notes: ${notes || "None"}

Please contact me with the final quotation.

Creative Spaces, Happy Faces.
`;

        window.open(
            `https://wa.me/916383431936?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <div className="honeycomb-page">

            {/* HERO SECTION */}

            <section className="honeycomb-hero">
                <div className="honeycomb-hero-content">

                    <div className="honeycomb-eyebrow">
                        SMART WINDOW COLLECTION
                    </div>

                    <div className="honeycomb-hero-title">
                        Honeycomb Blinds
                        <span className="honeycomb-title-dot">.</span>
                    </div>

                    <div className="honeycomb-hero-description">
                        Discover the beauty of cellular window coverings.
                        Designed with unique honeycomb pockets to help
                        improve thermal comfort, manage daylight and
                        create a peaceful indoor environment.
                    </div>

                    <div className="honeycomb-hero-actions">
                        <button
                            className="honeycomb-primary-button"
                            onClick={() =>
                                document
                                    .getElementById("honeycomb-calculator")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            Configure Your Blinds
                        </button>

                        <button
                            className="honeycomb-outline-button"
                            onClick={() => navigate("/contact")}
                        >
                            Talk to Our Team →
                        </button>
                    </div>

                    <div className="honeycomb-hero-features">
                        <div className="honeycomb-hero-feature">
                            <span>✓</span>
                            Thermal Comfort
                        </div>

                        <div className="honeycomb-hero-feature">
                            <span>✓</span>
                            Light Management
                        </div>

                        <div className="honeycomb-hero-feature">
                            <span>✓</span>
                            Custom Made
                        </div>
                    </div>

                </div>

                <div className="honeycomb-image-caption">
                    <div className="honeycomb-image-caption-label">
                        PREMIUM WINDOW SOLUTIONS
                    </div>
                    <div className="honeycomb-image-caption-title">
                        Comfort in Every Cell
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}

            <section className="honeycomb-intro-section">

                <div className="honeycomb-section-heading">
                    <div className="honeycomb-eyebrow">
                        THE CELLULAR ADVANTAGE
                    </div>

                    <div className="honeycomb-section-title">
                        More Than Just Window Blinds
                    </div>

                    <div className="honeycomb-section-description">
                        Honeycomb blinds use a distinctive cellular structure
                        that traps air within their pockets. This can help
                        reduce heat transfer through windows while providing
                        a stylish and comfortable interior finish.
                    </div>
                </div>

                <div className="honeycomb-benefit-grid">

                    <div className="honeycomb-benefit-card">
                        <div className="honeycomb-benefit-icon">⌂</div>
                        <div className="honeycomb-benefit-title">
                            Thermal Insulation
                        </div>
                        <div className="honeycomb-benefit-description">
                            Cellular pockets help create an insulating layer
                            between the window and your room.
                        </div>
                    </div>

                    <div className="honeycomb-benefit-card">
                        <div className="honeycomb-benefit-icon">☀</div>
                        <div className="honeycomb-benefit-title">
                            Light Management
                        </div>
                        <div className="honeycomb-benefit-description">
                            Choose light-filtering or blackout fabrics
                            according to your lighting needs.
                        </div>
                    </div>

                    <div className="honeycomb-benefit-card">
                        <div className="honeycomb-benefit-icon">◈</div>
                        <div className="honeycomb-benefit-title">
                            Enhanced Privacy
                        </div>
                        <div className="honeycomb-benefit-description">
                            Enjoy greater privacy with carefully selected
                            cellular fabrics.
                        </div>
                    </div>

                    <div className="honeycomb-benefit-card">
                        <div className="honeycomb-benefit-icon">✧</div>
                        <div className="honeycomb-benefit-title">
                            Modern Appearance
                        </div>
                        <div className="honeycomb-benefit-description">
                            Minimal folds and clean lines complement
                            contemporary interiors.
                        </div>
                    </div>

                </div>
            </section>

            {/* CELL STRUCTURE */}

            <section className="honeycomb-structure-section">

                <div className="honeycomb-section-heading">
                    <div className="honeycomb-eyebrow">
                        UNDERSTAND THE DESIGN
                    </div>

                    <div className="honeycomb-section-title">
                        The Science Behind the Cells
                    </div>

                    <div className="honeycomb-section-description">
                        Choose between different cellular structures
                        depending on your comfort and insulation preferences.
                    </div>
                </div>

                <div className="honeycomb-structure-grid">

                    <div className="honeycomb-structure-card">
                        <div className="honeycomb-structure-image honeycomb-single-image" />

                        <div className="honeycomb-structure-content">
                            <div className="honeycomb-structure-label">
                                CLEAN & LIGHTWEIGHT
                            </div>

                            <div className="honeycomb-structure-title">
                                Single Cell
                            </div>

                            <div className="honeycomb-structure-description">
                                A single honeycomb layer creates a neat profile
                                with air pockets for everyday thermal comfort.
                            </div>

                            <div className="honeycomb-structure-footer">
                                Ideal for bedrooms and living spaces.
                            </div>
                        </div>
                    </div>

                    <div className="honeycomb-structure-card">
                        <div className="honeycomb-structure-image honeycomb-double-image" />

                        <div className="honeycomb-structure-content">
                            <div className="honeycomb-structure-label">
                                ENHANCED INSULATION
                            </div>

                            <div className="honeycomb-structure-title">
                                Double Cell
                            </div>

                            <div className="honeycomb-structure-description">
                                Two cellular layers provide additional air
                                pockets and a more substantial insulating structure.
                            </div>

                            <div className="honeycomb-structure-footer">
                                Ideal for spaces needing extra thermal comfort.
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* FABRIC COLLECTION */}

            <section className="honeycomb-fabric-section">

                <div className="honeycomb-section-heading">
                    <div className="honeycomb-eyebrow">
                        FIND YOUR PERFECT FABRIC
                    </div>

                    <div className="honeycomb-section-title">
                        Fabrics for Every Mood and Moment
                    </div>

                    <div className="honeycomb-section-description">
                        From soft natural daylight to room-darkening
                        comfort, choose the right fabric for your lifestyle.
                    </div>
                </div>

                <div className="honeycomb-fabric-grid">

                    <div className="honeycomb-fabric-card">
                        <div className="honeycomb-fabric-image honeycomb-light-image" />

                        <div className="honeycomb-fabric-content">
                            <div className="honeycomb-fabric-tag">
                                NATURAL DAYLIGHT
                            </div>

                            <div className="honeycomb-fabric-title">
                                Light Filtering
                            </div>

                            <div className="honeycomb-fabric-description">
                                Gently diffuses sunlight while allowing
                                comfortable natural brightness.
                            </div>

                            <div className="honeycomb-fabric-price">
                                Starting ₹280 <span>/ sq.ft</span>
                            </div>
                        </div>
                    </div>

                    <div className="honeycomb-fabric-card">
                        <div className="honeycomb-fabric-image honeycomb-semi-image" />

                        <div className="honeycomb-fabric-content">
                            <div className="honeycomb-fabric-tag">
                                BALANCED COMFORT
                            </div>

                            <div className="honeycomb-fabric-title">
                                Semi Blackout
                            </div>

                            <div className="honeycomb-fabric-description">
                                A balanced option for managing daylight
                                and maintaining indoor privacy.
                            </div>

                            <div className="honeycomb-fabric-price">
                                Starting ₹380 <span>/ sq.ft</span>
                            </div>
                        </div>
                    </div>

                    <div className="honeycomb-fabric-card">
                        <div className="honeycomb-fabric-image honeycomb-blackout-image" />

                        <div className="honeycomb-fabric-content">
                            <div className="honeycomb-fabric-tag">
                                MAXIMUM DARKNESS
                            </div>

                            <div className="honeycomb-fabric-title">
                                Full Blackout
                            </div>

                            <div className="honeycomb-fabric-description">
                                Designed to significantly reduce incoming
                                light for bedrooms and media rooms.
                            </div>

                            <div className="honeycomb-fabric-price">
                                Starting ₹480 <span>/ sq.ft</span>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* APPLICATIONS */}

            <section className="honeycomb-applications-section">

                <div className="honeycomb-section-heading">
                    <div className="honeycomb-eyebrow">
                        MADE FOR EVERY SPACE
                    </div>

                    <div className="honeycomb-section-title">
                        A Beautiful Fit for Every Room
                    </div>
                </div>

                <div className="honeycomb-application-grid">

                    <div className="honeycomb-application-card honeycomb-bedroom">
                        <div className="honeycomb-application-overlay">
                            <div>01 / PRIVATE COMFORT</div>
                            <div>Bedrooms</div>
                        </div>
                    </div>

                    <div className="honeycomb-application-card honeycomb-living">
                        <div className="honeycomb-application-overlay">
                            <div>02 / EVERYDAY ELEGANCE</div>
                            <div>Living Rooms</div>
                        </div>
                    </div>

                    <div className="honeycomb-application-card honeycomb-office">
                        <div className="honeycomb-application-overlay">
                            <div>03 / WORKSPACE COMFORT</div>
                            <div>Office Spaces</div>
                        </div>
                    </div>

                    <div className="honeycomb-application-card honeycomb-study">
                        <div className="honeycomb-application-overlay">
                            <div>04 / FOCUSED LIVING</div>
                            <div>Study Rooms</div>
                        </div>
                    </div>

                </div>
            </section>

            {/* CALCULATOR */}

            <section
                className="honeycomb-calculator-section"
                id="honeycomb-calculator"
            >

                <div className="honeycomb-section-heading">
                    <div className="honeycomb-eyebrow">
                        DESIGN YOUR OWN HONEYCOMB BLINDS
                    </div>

                    <div className="honeycomb-section-title">
                        Customise & Calculate Your Price
                    </div>

                    <div className="honeycomb-section-description">
                        Select your fabric, cell structure, colour and
                        measurements to calculate your estimated project cost.
                    </div>
                </div>

                <div className="honeycomb-calculator-layout">

                    <div className="honeycomb-calculator-main">

                        {/* STEP 01 */}

                        <div className="honeycomb-config-card">

                            <div className="honeycomb-config-heading">
                                <div className="honeycomb-step-number">01</div>

                                <div>
                                    <div className="honeycomb-config-title">
                                        Fabric Selection
                                    </div>

                                    <div className="honeycomb-config-subtitle">
                                        Choose the level of light control you need.
                                    </div>
                                </div>
                            </div>

                            <div className="honeycomb-option-grid">
                                {fabricOptions.map((item) => (
                                    <button
                                        key={item.name}
                                        className={`honeycomb-option-card ${fabric === item.name
                                                ? "honeycomb-option-active"
                                                : ""
                                            }`}
                                        onClick={() => setFabric(item.name)}
                                    >
                                        <div className="honeycomb-option-tag">
                                            {item.tag}
                                        </div>

                                        <div className="honeycomb-option-title">
                                            {item.name}
                                        </div>

                                        <div className="honeycomb-option-description">
                                            {item.description}
                                        </div>

                                        <div className="honeycomb-option-price">
                                            ₹{item.rate}/sq.ft
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <div className="honeycomb-field-label">
                                Quality Level
                            </div>

                            <div className="honeycomb-select-grid">
                                {qualityOptions.map((item) => (
                                    <button
                                        key={item.name}
                                        className={`honeycomb-select-option ${quality === item.name
                                                ? "honeycomb-select-active"
                                                : ""
                                            }`}
                                        onClick={() => setQuality(item.name)}
                                    >
                                        {item.name}
                                    </button>
                                ))}
                            </div>

                        </div>

                        {/* STEP 02 */}

                        <div className="honeycomb-config-card">

                            <div className="honeycomb-config-heading">
                                <div className="honeycomb-step-number">02</div>

                                <div>
                                    <div className="honeycomb-config-title">
                                        Cellular Structure
                                    </div>

                                    <div className="honeycomb-config-subtitle">
                                        Select the cellular construction.
                                    </div>
                                </div>
                            </div>

                            <div className="honeycomb-option-grid">
                                {cellOptions.map((item) => (
                                    <button
                                        key={item.name}
                                        className={`honeycomb-option-card ${cell === item.name
                                                ? "honeycomb-option-active"
                                                : ""
                                            }`}
                                        onClick={() => setCell(item.name)}
                                    >
                                        <div className="honeycomb-option-title">
                                            {item.name}
                                        </div>

                                        <div className="honeycomb-option-description">
                                            {item.description}
                                        </div>

                                        <div className="honeycomb-option-price">
                                            {item.rate === 1
                                                ? "Standard Rate"
                                                : "25% Additional"}
                                        </div>
                                    </button>
                                ))}
                            </div>

                        </div>

                        {/* STEP 03 */}

                        <div className="honeycomb-config-card">

                            <div className="honeycomb-config-heading">
                                <div className="honeycomb-step-number">03</div>

                                <div>
                                    <div className="honeycomb-config-title">
                                        Colour & Appearance
                                    </div>

                                    <div className="honeycomb-config-subtitle">
                                        Select the colour that matches your interiors.
                                    </div>
                                </div>
                            </div>

                            <div className="honeycomb-field-label">
                                Fabric Colour
                            </div>

                            <div className="honeycomb-colour-grid">
                                {[
                                    { name: "Pure White", colour: "#f7f6f0" },
                                    { name: "Ivory", colour: "#e9e1ce" },
                                    { name: "Cream", colour: "#e8d8b9" },
                                    { name: "Beige", colour: "#cdb99b" },
                                    { name: "Light Grey", colour: "#c5c7c4" },
                                    { name: "Charcoal", colour: "#555957" },
                                    { name: "Sand", colour: "#b8a68d" },
                                    { name: "Custom Colour", colour: "#d9d4c8" },
                                ].map((item) => (
                                    <button
                                        key={item.name}
                                        className={`honeycomb-colour-option ${colour === item.name
                                                ? "honeycomb-colour-active"
                                                : ""
                                            }`}
                                        onClick={() => setColour(item.name)}
                                    >
                                        <div
                                            className="honeycomb-colour-swatch"
                                            style={{ backgroundColor: item.colour }}
                                        />

                                        <div className="honeycomb-colour-name">
                                            {item.name}
                                        </div>
                                    </button>
                                ))}
                            </div>

                        </div>

                        {/* STEP 04 */}

                        <div className="honeycomb-config-card">

                            <div className="honeycomb-config-heading">
                                <div className="honeycomb-step-number">04</div>

                                <div>
                                    <div className="honeycomb-config-title">
                                        Operation & Mounting
                                    </div>

                                    <div className="honeycomb-config-subtitle">
                                        Choose your preferred operating system.
                                    </div>
                                </div>
                            </div>

                            <div className="honeycomb-field-label">
                                Operating System
                            </div>

                            <div className="honeycomb-select-grid">
                                {operationOptions.map((item) => (
                                    <button
                                        key={item}
                                        className={`honeycomb-select-option ${operation === item
                                                ? "honeycomb-select-active"
                                                : ""
                                            }`}
                                        onClick={() => handleOperation(item)}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>

                            <div className="honeycomb-field-label">
                                Mounting Preference
                            </div>

                            <div className="honeycomb-select-grid">
                                {mountingOptions.map((item) => (
                                    <button
                                        key={item}
                                        className={`honeycomb-select-option ${mounting === item
                                                ? "honeycomb-select-active"
                                                : ""
                                            }`}
                                        onClick={() => setMounting(item)}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>

                        </div>

                        {/* STEP 05 */}

                        <div className="honeycomb-config-card">

                            <div className="honeycomb-config-heading">
                                <div className="honeycomb-step-number">05</div>

                                <div>
                                    <div className="honeycomb-config-title">
                                        Window Measurements
                                    </div>

                                    <div className="honeycomb-config-subtitle">
                                        Enter your window dimensions in inches.
                                    </div>
                                </div>
                            </div>

                            {windows.map((item, index) => (
                                <div
                                    className="honeycomb-window-card"
                                    key={item.id}
                                >

                                    <div className="honeycomb-window-heading">

                                        <div className="honeycomb-window-title">
                                            Window {index + 1}
                                        </div>

                                        {windows.length > 1 && (
                                            <button
                                                className="honeycomb-remove-button"
                                                onClick={() => removeWindow(item.id)}
                                            >
                                                Remove ×
                                            </button>
                                        )}

                                    </div>

                                    <div className="honeycomb-measurement-grid">

                                        <div className="honeycomb-input-group">
                                            <div className="honeycomb-field-label">
                                                Width (inches)
                                            </div>

                                            <input
                                                className="honeycomb-input"
                                                type="number"
                                                min="0"
                                                placeholder="Enter width"
                                                value={item.width}
                                                onChange={(event) =>
                                                    updateWindow(
                                                        item.id,
                                                        "width",
                                                        event.target.value
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="honeycomb-input-group">
                                            <div className="honeycomb-field-label">
                                                Height (inches)
                                            </div>

                                            <input
                                                className="honeycomb-input"
                                                type="number"
                                                min="0"
                                                placeholder="Enter height"
                                                value={item.height}
                                                onChange={(event) =>
                                                    updateWindow(
                                                        item.id,
                                                        "height",
                                                        event.target.value
                                                    )
                                                }
                                            />
                                        </div>

                                        <div className="honeycomb-input-group">
                                            <div className="honeycomb-field-label">
                                                Quantity
                                            </div>

                                            <input
                                                className="honeycomb-input"
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(event) =>
                                                    updateWindow(
                                                        item.id,
                                                        "quantity",
                                                        event.target.value
                                                    )
                                                }
                                            />
                                        </div>

                                    </div>

                                    <div className="honeycomb-window-area">
                                        Calculated Area

                                        <div>
                                            {calculations.windowDetails[
                                                index
                                            ].area.toFixed(2)}{" "}
                                            sq.ft
                                        </div>
                                    </div>

                                </div>
                            ))}

                            <button
                                className="honeycomb-add-window-button"
                                onClick={addWindow}
                            >
                                + Add Another Window
                            </button>

                        </div>

                        {/* STEP 06 */}

                        <div className="honeycomb-config-card">

                            <div className="honeycomb-config-heading">
                                <div className="honeycomb-step-number">06</div>

                                <div>
                                    <div className="honeycomb-config-title">
                                        Additional Features
                                    </div>

                                    <div className="honeycomb-config-subtitle">
                                        Enhance the convenience of your blinds.
                                    </div>
                                </div>
                            </div>

                            <div className="honeycomb-addon-list">

                                <label className="honeycomb-addon-card">
                                    <input
                                        type="checkbox"
                                        checked={installation}
                                        onChange={(event) =>
                                            setInstallation(event.target.checked)
                                        }
                                    />

                                    <span className="honeycomb-addon-content">
                                        <span className="honeycomb-addon-title">
                                            Professional Installation
                                        </span>

                                        <span className="honeycomb-addon-description">
                                            Professional fitting and installation support.
                                        </span>
                                    </span>

                                    <span className="honeycomb-addon-price">
                                        + ₹500
                                    </span>
                                </label>

                                <label className="honeycomb-addon-card">
                                    <input
                                        type="checkbox"
                                        checked={topDown}
                                        onChange={(event) =>
                                            setTopDown(event.target.checked)
                                        }
                                    />

                                    <span className="honeycomb-addon-content">
                                        <span className="honeycomb-addon-title">
                                            Top Down / Bottom Up
                                        </span>

                                        <span className="honeycomb-addon-description">
                                            Allows operation from the top and bottom
                                            on compatible systems.
                                        </span>
                                    </span>

                                    <span className="honeycomb-addon-price">
                                        + ₹1,200
                                    </span>
                                </label>

                                <label className="honeycomb-addon-card">
                                    <input
                                        type="checkbox"
                                        checked={motor}
                                        onChange={(event) =>
                                            handleMotor(event.target.checked)
                                        }
                                    />

                                    <span className="honeycomb-addon-content">
                                        <span className="honeycomb-addon-title">
                                            Motorisation Upgrade
                                        </span>

                                        <span className="honeycomb-addon-description">
                                            Motorised operation for compatible
                                            honeycomb blind systems.
                                        </span>
                                    </span>

                                    <span className="honeycomb-addon-price">
                                        + ₹2,500
                                    </span>
                                </label>

                            </div>

                        </div>

                        {/* STEP 07 */}

                        <div className="honeycomb-config-card">

                            <div className="honeycomb-config-heading">
                                <div className="honeycomb-step-number">07</div>

                                <div>
                                    <div className="honeycomb-config-title">
                                        Contact Details
                                    </div>

                                    <div className="honeycomb-config-subtitle">
                                        Share your information for a final quotation.
                                    </div>
                                </div>
                            </div>

                            <div className="honeycomb-contact-grid">

                                <div className="honeycomb-input-group">
                                    <div className="honeycomb-field-label">
                                        Your Name *
                                    </div>

                                    <input
                                        className="honeycomb-input"
                                        value={customerName}
                                        onChange={(event) =>
                                            setCustomerName(event.target.value)
                                        }
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div className="honeycomb-input-group">
                                    <div className="honeycomb-field-label">
                                        Mobile Number *
                                    </div>

                                    <input
                                        className="honeycomb-input"
                                        type="tel"
                                        value={phone}
                                        onChange={(event) =>
                                            setPhone(event.target.value)
                                        }
                                        placeholder="Enter mobile number"
                                    />
                                </div>

                                <div className="honeycomb-input-group honeycomb-full-width">
                                    <div className="honeycomb-field-label">
                                        Location
                                    </div>

                                    <input
                                        className="honeycomb-input"
                                        value={location}
                                        onChange={(event) =>
                                            setLocation(event.target.value)
                                        }
                                        placeholder="Enter your city / area"
                                    />
                                </div>

                                <div className="honeycomb-input-group honeycomb-full-width">
                                    <div className="honeycomb-field-label">
                                        Additional Requirements
                                    </div>

                                    <textarea
                                        className="honeycomb-input honeycomb-textarea"
                                        value={notes}
                                        onChange={(event) =>
                                            setNotes(event.target.value)
                                        }
                                        placeholder="Share your requirements..."
                                    />
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* PRICE SUMMARY */}

                    <aside className="honeycomb-summary-card">

                        <div className="honeycomb-summary-header">
                            <div className="honeycomb-summary-eyebrow">
                                YOUR CUSTOM DESIGN
                            </div>

                            <div className="honeycomb-summary-title">
                                Price Summary
                            </div>

                            <div className="honeycomb-summary-subtitle">
                                Your estimated project details.
                            </div>
                        </div>

                        <div className="honeycomb-summary-product">
                            <div className="honeycomb-summary-product-name">
                                Honeycomb Blinds
                            </div>

                            <div className="honeycomb-summary-product-type">
                                {fabric} · {cell}
                            </div>
                        </div>

                        <div className="honeycomb-summary-details">

                            <div className="honeycomb-summary-row">
                                <div>Quality</div>
                                <div>{quality}</div>
                            </div>

                            <div className="honeycomb-summary-row">
                                <div>Colour</div>
                                <div>{colour}</div>
                            </div>

                            <div className="honeycomb-summary-row">
                                <div>Operation</div>
                                <div>{operation}</div>
                            </div>

                            <div className="honeycomb-summary-row">
                                <div>Mounting</div>
                                <div>{mounting}</div>
                            </div>

                            <div className="honeycomb-summary-row">
                                <div>Total Windows</div>
                                <div>{windows.length}</div>
                            </div>

                            <div className="honeycomb-summary-row">
                                <div>Total Area</div>
                                <div>
                                    {calculations.totalArea.toFixed(2)} sq.ft
                                </div>
                            </div>

                            <div className="honeycomb-summary-row">
                                <div>Rate / sq.ft</div>
                                <div>{formatPrice(calculations.rate)}</div>
                            </div>

                        </div>

                        <div className="honeycomb-summary-divider" />

                        <div className="honeycomb-summary-price-row">
                            <div>Material Amount</div>
                            <div>
                                {formatPrice(calculations.materialAmount)}
                            </div>
                        </div>

                        <div className="honeycomb-summary-price-row">
                            <div>Additional Services</div>
                            <div>
                                {formatPrice(calculations.addonAmount)}
                            </div>
                        </div>

                        <div className="honeycomb-total-box">

                            <div className="honeycomb-total-label">
                                Estimated Total
                            </div>

                            <div className="honeycomb-total-price">
                                {formatPrice(calculations.total)}
                            </div>

                            <div className="honeycomb-total-note">
                                Final price may vary according to actual
                                measurements, fabric specifications and
                                supplier quotation.
                            </div>

                        </div>

                        <button
                            className="honeycomb-whatsapp-button"
                            onClick={sendWhatsApp}
                        >
                            Send Enquiry on WhatsApp →
                        </button>

                        <button
                            className="honeycomb-reset-button"
                            onClick={resetCalculator}
                        >
                            ↻ Reset Calculator
                        </button>

                        <div className="honeycomb-support">
                            Need assistance with your selection?

                            <div>63834 31936</div>
                        </div>

                    </aside>

                </div>
            </section>

            {/* PROCESS */}

            <section className="honeycomb-process-section">

                <div className="honeycomb-section-heading">
                    <div className="honeycomb-eyebrow">
                        YOUR JOURNEY WITH SIVENTHRA
                    </div>

                    <div className="honeycomb-section-title">
                        From Your Idea to Beautiful Windows
                    </div>
                </div>

                <div className="honeycomb-process-grid">

                    <div className="honeycomb-process-card">
                        <div className="honeycomb-process-number">01</div>
                        <div className="honeycomb-process-title">
                            Explore Designs
                        </div>
                        <div className="honeycomb-process-description">
                            Select your preferred fabric, colour and cell structure.
                        </div>
                    </div>

                    <div className="honeycomb-process-card">
                        <div className="honeycomb-process-number">02</div>
                        <div className="honeycomb-process-title">
                            Measurements
                        </div>
                        <div className="honeycomb-process-description">
                            Get accurate window measurements and recommendations.
                        </div>
                    </div>

                    <div className="honeycomb-process-card">
                        <div className="honeycomb-process-number">03</div>
                        <div className="honeycomb-process-title">
                            Customisation
                        </div>
                        <div className="honeycomb-process-description">
                            Your chosen blinds are prepared to your specifications.
                        </div>
                    </div>

                    <div className="honeycomb-process-card">
                        <div className="honeycomb-process-number">04</div>
                        <div className="honeycomb-process-title">
                            Installation
                        </div>
                        <div className="honeycomb-process-description">
                            Complete your space with professionally fitted blinds.
                        </div>
                    </div>

                </div>
            </section>

            {/* FINAL CTA */}

            <section className="honeycomb-cta-section">

                <div className="honeycomb-cta-content">

                    <div className="honeycomb-cta-eyebrow">
                        SIVENTHRA INTERIOR AND DECORS
                    </div>

                    <div className="honeycomb-cta-title">
                        Bring Comfort, Style and Elegance to Your Windows.
                    </div>

                    <div className="honeycomb-cta-description">
                        Discover beautifully customised honeycomb blinds
                        designed around your space and lifestyle.
                    </div>

                    <button
                        className="honeycomb-cta-button"
                        onClick={() => navigate("/contact")}
                    >
                        Contact Our Team →
                    </button>

                </div>
            </section>

        </div>
    );
}

export default HoneycombBlinds;
