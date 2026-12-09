
import React, { useMemo, useState } from "react";
import "./RomanBlinds.css";

const FABRICS = [
    { id: "budget", name: "Budget", price: 120, description: "Simple and elegant" },
    { id: "premium", name: "Premium", price: 180, description: "Rich fabric finish" },
    { id: "luxury", name: "Luxury", price: 250, description: "Exclusive premium collection" }
];

const DISTRICTS = [
    { name: "Nellore", state: "Andhra Pradesh", charge: 200 },
    { name: "Tirupati", state: "Andhra Pradesh", charge: 500 },
    { name: "Prakasam", state: "Andhra Pradesh", charge: 600 },
    { name: "Kadapa", state: "Andhra Pradesh", charge: 650 },
    { name: "Annamayya", state: "Andhra Pradesh", charge: 700 },
    { name: "Chittoor", state: "Andhra Pradesh", charge: 650 },
    { name: "Guntur", state: "Andhra Pradesh", charge: 800 },
    { name: "Palnadu", state: "Andhra Pradesh", charge: 850 },
    { name: "Bapatla", state: "Andhra Pradesh", charge: 750 },
    { name: "Krishna", state: "Andhra Pradesh", charge: 900 },
    { name: "NTR", state: "Andhra Pradesh", charge: 950 },
    { name: "West Godavari", state: "Andhra Pradesh", charge: 1100 },
    { name: "East Godavari", state: "Andhra Pradesh", charge: 1200 },
    { name: "Kakinada", state: "Andhra Pradesh", charge: 1250 },
    { name: "Konaseema", state: "Andhra Pradesh", charge: 1300 },
    { name: "Eluru", state: "Andhra Pradesh", charge: 1100 },
    { name: "Visakhapatnam", state: "Andhra Pradesh", charge: 1500 },
    { name: "Anakapalli", state: "Andhra Pradesh", charge: 1500 },
    { name: "Vizianagaram", state: "Andhra Pradesh", charge: 1600 },
    { name: "Srikakulam", state: "Andhra Pradesh", charge: 1800 },
    { name: "Kurnool", state: "Andhra Pradesh", charge: 1100 },
    { name: "Nandyal", state: "Andhra Pradesh", charge: 1100 },
    { name: "Anantapur", state: "Andhra Pradesh", charge: 1200 },
    { name: "Sri Sathya Sai", state: "Andhra Pradesh", charge: 1300 },
    { name: "Alluri Sitharama Raju", state: "Andhra Pradesh", charge: 1800 },
    { name: "Parvathipuram Manyam", state: "Andhra Pradesh", charge: 1700 },
    { name: "Hyderabad", state: "Telangana", charge: 1400 },
    { name: "Ranga Reddy", state: "Telangana", charge: 1400 },
    { name: "Medchal-Malkajgiri", state: "Telangana", charge: 1450 },
    { name: "Sangareddy", state: "Telangana", charge: 1600 },
    { name: "Vikarabad", state: "Telangana", charge: 1700 },
    { name: "Nalgonda", state: "Telangana", charge: 1200 },
    { name: "Suryapet", state: "Telangana", charge: 1100 },
    { name: "Khammam", state: "Telangana", charge: 1500 },
    { name: "Warangal", state: "Telangana", charge: 1600 },
    { name: "Hanamkonda", state: "Telangana", charge: 1600 },
    { name: "Karimnagar", state: "Telangana", charge: 1700 },
    { name: "Nizamabad", state: "Telangana", charge: 1900 },
    { name: "Adilabad", state: "Telangana", charge: 2300 },
    { name: "Mahabubnagar", state: "Telangana", charge: 1500 },
    { name: "Jogulamba Gadwal", state: "Telangana", charge: 1600 },
    { name: "Wanaparthy", state: "Telangana", charge: 1500 },
    { name: "Nagarkurnool", state: "Telangana", charge: 1400 },
    { name: "Jagtial", state: "Telangana", charge: 1800 },
    { name: "Peddapalli", state: "Telangana", charge: 1800 },
    { name: "Mancherial", state: "Telangana", charge: 2200 },
    { name: "Kamareddy", state: "Telangana", charge: 1900 },
    { name: "Siddipet", state: "Telangana", charge: 1600 },
    { name: "Medak", state: "Telangana", charge: 1700 },
    { name: "Yadadri Bhuvanagiri", state: "Telangana", charge: 1300 },
    { name: "Jangaon", state: "Telangana", charge: 1600 },
    { name: "Mahabubabad", state: "Telangana", charge: 1700 },
    { name: "Bhadradri Kothagudem", state: "Telangana", charge: 1900 },
    { name: "Mulugu", state: "Telangana", charge: 1900 },
    { name: "Jayashankar Bhupalpally", state: "Telangana", charge: 1800 },
    { name: "Narayanpet", state: "Telangana", charge: 1700 },
    { name: "Rajanna Sircilla", state: "Telangana", charge: 1800 },
    { name: "Kumuram Bheem Asifabad", state: "Telangana", charge: 2400 }
];

const ADDON_PRICES = {
    blackout: 45,
    motorized: 3500,
    chain: 500
};

const INSTALLATION_CHARGE = 500;

const RomanBlinds = () => {
    const [blindType, setBlindType] = useState("Flat Roman");
    const [fabric, setFabric] = useState("premium");

    const [widthFeet, setWidthFeet] = useState("5");
    const [widthInches, setWidthInches] = useState("0");
    const [heightFeet, setHeightFeet] = useState("6");
    const [heightInches, setHeightInches] = useState("0");

    const [quantity, setQuantity] = useState(1);
    const [blackout, setBlackout] = useState(false);
    const [motorized, setMotorized] = useState(false);
    const [chain, setChain] = useState(true);
    const [mounting, setMounting] = useState("Inside Mount");

    const [installation, setInstallation] = useState(true);
    const [district, setDistrict] = useState("Nellore");

    // const [showSummary, setShowSummary] = useState(true);

    const selectedFabric = FABRICS.find(item => item.id === fabric);
    const selectedDistrict = DISTRICTS.find(item => item.name === district);

    const width = Number(widthFeet || 0) + Number(widthInches || 0) / 12;
    const height = Number(heightFeet || 0) + Number(heightInches || 0) / 12;

    const area = Math.max(0, width * height);

    const calculation = useMemo(() => {
        const material = area * selectedFabric.price * quantity;
        const blackoutCost = blackout ? area * ADDON_PRICES.blackout * quantity : 0;
        const motorCost = motorized ? ADDON_PRICES.motorized * quantity : 0;
        const chainCost = chain && !motorized ? ADDON_PRICES.chain * quantity : 0;
        const installationCost = installation ? INSTALLATION_CHARGE : 0;
        const transportCost = selectedDistrict?.charge || 0;

        const total = material + blackoutCost + motorCost +
            chainCost + installationCost + transportCost;

        return {
            material,
            blackoutCost,
            motorCost,
            chainCost,
            installationCost,
            transportCost,
            total
        };
    }, [
        area,
        quantity,
        selectedFabric.price,
        blackout,
        motorized,
        chain,
        installation,
        selectedDistrict
    ]);

    const formatPrice = value =>
        "₹" + Math.round(value).toLocaleString("en-IN");

    const resetCalculator = () => {
        setBlindType("Flat Roman");
        setFabric("premium");
        setWidthFeet("5");
        setWidthInches("0");
        setHeightFeet("6");
        setHeightInches("0");
        setQuantity(1);
        setBlackout(false);
        setMotorized(false);
        setChain(true);
        setMounting("Inside Mount");
        setInstallation(true);
        setDistrict("Nellore");
    };

    const sendWhatsApp = () => {
        const message = `
*SIVENTHRA INTERIOR & DECORS*
Roman Blinds Quotation Request

Blind Type: ${blindType}
Fabric: ${selectedFabric.name}
Width: ${widthFeet}' ${widthInches}"
Height: ${heightFeet}' ${heightInches}"
Area per blind: ${area.toFixed(2)} sq.ft.
Quantity: ${quantity}
Mounting: ${mounting}

Blackout Lining: ${blackout ? "Yes" : "No"}
Motorized: ${motorized ? "Yes" : "No"}
Chain Mechanism: ${chain ? "Yes" : "No"}

Material: ${formatPrice(calculation.material)}
Blackout: ${formatPrice(calculation.blackoutCost)}
Motor: ${formatPrice(calculation.motorCost)}
Chain: ${formatPrice(calculation.chainCost)}
Installation: ${formatPrice(calculation.installationCost)}
Transport (${district}): ${formatPrice(calculation.transportCost)}

*Estimated Total: ${formatPrice(calculation.total)}*

Please contact me for confirmation.
        `;

        window.open(
            `https://wa.me/916383431936?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    };

    return (
        <div className="roman-page">

            <section className="roman-hero">
                <div className="roman-hero-content">
                    <div className="roman-eyebrow">SIVENTHRA INTERIOR & DECORS</div>
                    <h1 className="roman-hero-title">Roman Blinds</h1>
                    <p className="roman-hero-description">
                        Elegant folds. Beautiful fabrics. Perfectly customized
                        window solutions for your space.
                    </p>
                    <div className="roman-hero-tags">
                        <span>Premium Quality</span>
                        <span>Custom Measurements</span>
                        <span>Professional Installation</span>
                    </div>
                </div>
                <div className="roman-hero-image">
                    <div className="roman-image-label">
                        <span>TIMELESS ELEGANCE</span>
                        <strong>Designed around your windows.</strong>
                    </div>
                </div>
            </section>

            <section className="roman-intro">
                <div className="roman-section-heading">
                    <span className="roman-overline">CUSTOMIZE YOUR WINDOWS</span>
                    <h2>Design Your Roman Blinds</h2>
                    <p>Choose your style, enter your measurements and calculate your price instantly.</p>
                </div>
            </section>

            <section className="roman-calculator-layout">

                <div className="roman-form-column">

                    <div className="roman-card">
                        <div className="roman-card-heading">
                            <span className="roman-step">01</span>
                            <div>
                                <h3>Select Blind Style</h3>
                                <p>Choose your preferred Roman blind design.</p>
                            </div>
                        </div>

                        <div className="roman-style-grid">
                            {["Flat Roman", "Soft Fold Roman", "Hobbled Roman", "Blackout Roman"].map((item, index) => (
                                <div
                                    key={item}
                                    className={`roman-style-option ${blindType === item ? "active" : ""}`}
                                    onClick={() => setBlindType(item)}
                                >
                                    <div className={`roman-style-visual roman-style-${index + 1}`}>
                                        <div className="roman-style-fabric">
                                            <div></div>
                                            <div></div>
                                            <div></div>
                                        </div>
                                    </div>
                                    <div className="roman-style-name">{item}</div>
                                    <div className="roman-style-check">
                                        {blindType === item ? "✓ Selected" : "Select style"}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="roman-card">
                        <div className="roman-card-heading">
                            <span className="roman-step">02</span>
                            <div>
                                <h3>Window Measurements</h3>
                                <p>Enter your window width and height.</p>
                            </div>
                        </div>

                        <div className="roman-measurement-grid">
                            <div className="roman-measurement-box">
                                <label>Width</label>
                                <div className="roman-measurement-inputs">
                                    <div>
                                        <input
                                            type="number"
                                            min="0"
                                            value={widthFeet}
                                            onChange={e => setWidthFeet(e.target.value)}
                                        />
                                        <span>Feet</span>
                                    </div>
                                    <div>
                                        <input
                                            type="number"
                                            min="0"
                                            max="11"
                                            value={widthInches}
                                            onChange={e => setWidthInches(e.target.value)}
                                        />
                                        <span>Inches</span>
                                    </div>
                                </div>
                            </div>

                            <div className="roman-measurement-box">
                                <label>Height</label>
                                <div className="roman-measurement-inputs">
                                    <div>
                                        <input
                                            type="number"
                                            min="0"
                                            value={heightFeet}
                                            onChange={e => setHeightFeet(e.target.value)}
                                        />
                                        <span>Feet</span>
                                    </div>
                                    <div>
                                        <input
                                            type="number"
                                            min="0"
                                            max="11"
                                            value={heightInches}
                                            onChange={e => setHeightInches(e.target.value)}
                                        />
                                        <span>Inches</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="roman-area-result">
                            <div>
                                <span>Calculated Area</span>
                                <strong>{area.toFixed(2)} <small>sq.ft.</small></strong>
                            </div>
                            <div className="roman-area-icon">▦</div>
                        </div>

                        <div className="roman-quantity">
                            <label>Number of Windows</label>
                            <div className="roman-quantity-control">
                                <button
                                    type="button"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                >−</button>
                                <strong>{quantity}</strong>
                                <button
                                    type="button"
                                    onClick={() => setQuantity(Math.min(50, quantity + 1))}
                                >+</button>
                            </div>
                        </div>
                    </div>

                    <div className="roman-card">
                        <div className="roman-card-heading">
                            <span className="roman-step">03</span>
                            <div>
                                <h3>Choose Your Fabric</h3>
                                <p>Select a fabric collection according to your budget.</p>
                            </div>
                        </div>

                        <div className="roman-fabric-grid">
                            {FABRICS.map(item => (
                                <div
                                    key={item.id}
                                    className={`roman-fabric-option ${fabric === item.id ? "active" : ""}`}
                                    onClick={() => setFabric(item.id)}
                                >
                                    <div className={`roman-fabric-swatch roman-swatch-${item.id}`}></div>
                                    <strong>{item.name}</strong>
                                    <span>{item.description}</span>
                                    <b>{formatPrice(item.price)} / sq.ft.</b>
                                    <div className="roman-fabric-selected">
                                        {fabric === item.id ? "✓ Selected" : "Choose fabric"}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="roman-card">
                        <div className="roman-card-heading">
                            <span className="roman-step">04</span>
                            <div>
                                <h3>Additional Features</h3>
                                <p>Customize your blinds with additional options.</p>
                            </div>
                        </div>

                        <div className="roman-addon-list">
                            <label className="roman-addon-option">
                                <div>
                                    <strong>Blackout Lining</strong>
                                    <span>Additional light protection</span>
                                    <small>+ ₹{ADDON_PRICES.blackout} / sq.ft.</small>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={blackout}
                                    onChange={e => setBlackout(e.target.checked)}
                                />
                            </label>

                            <label className="roman-addon-option">
                                <div>
                                    <strong>Motorized Mechanism</strong>
                                    <span>Convenient motor-operated blinds</span>
                                    <small>+ {formatPrice(ADDON_PRICES.motorized)} / blind</small>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={motorized}
                                    onChange={e => {
                                        setMotorized(e.target.checked);
                                        if (e.target.checked) setChain(false);
                                    }}
                                />
                            </label>

                            <label className="roman-addon-option">
                                <div>
                                    <strong>Chain Mechanism</strong>
                                    <span>Manual operating mechanism</span>
                                    <small>+ {formatPrice(ADDON_PRICES.chain)} / blind</small>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={chain}
                                    disabled={motorized}
                                    onChange={e => setChain(e.target.checked)}
                                />
                            </label>
                        </div>

                        <div className="roman-mounting">
                            <strong>Mounting Preference</strong>
                            <div className="roman-mounting-options">
                                {["Inside Mount", "Outside Mount"].map(item => (
                                    <div
                                        key={item}
                                        className={`roman-mount-option ${mounting === item ? "active" : ""}`}
                                        onClick={() => setMounting(item)}
                                    >
                                        {mounting === item ? "✓ " : ""}{item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="roman-card">
                        <div className="roman-card-heading">
                            <span className="roman-step">05</span>
                            <div>
                                <h3>Installation & Delivery</h3>
                                <p>Select installation and your delivery district.</p>
                            </div>
                        </div>

                        <label className="roman-install-option">
                            <div>
                                <strong>Professional Installation</strong>
                                <span>Installation by Siventhra team</span>
                                <small>{formatPrice(INSTALLATION_CHARGE)} fixed charge</small>
                            </div>
                            <input
                                type="checkbox"
                                checked={installation}
                                onChange={e => setInstallation(e.target.checked)}
                            />
                        </label>

                        <div className="roman-district-select">
                            <label>Select Delivery District</label>
                            <select
                                value={district}
                                onChange={e => setDistrict(e.target.value)}
                            >
                                <optgroup label="Andhra Pradesh">
                                    {DISTRICTS.filter(item => item.state === "Andhra Pradesh").map(item => (
                                        <option key={item.name} value={item.name}>{item.name}</option>
                                    ))}
                                </optgroup>
                                <optgroup label="Telangana">
                                    {DISTRICTS.filter(item => item.state === "Telangana").map(item => (
                                        <option key={item.name} value={item.name}>{item.name}</option>
                                    ))}
                                </optgroup>
                            </select>
                            <span className="roman-transport-note">
                                Transportation: {formatPrice(calculation.transportCost)}
                            </span>
                        </div>
                    </div>

                </div>

                <aside className="roman-summary-column">
                    <div className="roman-summary-card">
                        <div className="roman-summary-header">
                            <span>YOUR ESTIMATE</span>
                            <h3>Price Summary</h3>
                            <p>Your customized Roman blinds quotation.</p>
                        </div>

                        <div className="roman-summary-details">
                            <div className="roman-summary-line">
                                <span>Blind Style</span>
                                <strong>{blindType}</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Fabric</span>
                                <strong>{selectedFabric.name}</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Area per window</span>
                                <strong>{area.toFixed(2)} sq.ft.</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Total area</span>
                                <strong>{(area * quantity).toFixed(2)} sq.ft.</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Quantity</span>
                                <strong>{quantity}</strong>
                            </div>
                        </div>

                        <div className="roman-summary-breakdown">
                            <div className="roman-summary-line">
                                <span>Material Cost</span>
                                <strong>{formatPrice(calculation.material)}</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Blackout Lining</span>
                                <strong>{formatPrice(calculation.blackoutCost)}</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Motorized Mechanism</span>
                                <strong>{formatPrice(calculation.motorCost)}</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Chain Mechanism</span>
                                <strong>{formatPrice(calculation.chainCost)}</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Installation</span>
                                <strong>{formatPrice(calculation.installationCost)}</strong>
                            </div>
                            <div className="roman-summary-line">
                                <span>Transport ({district})</span>
                                <strong>{formatPrice(calculation.transportCost)}</strong>
                            </div>
                        </div>

                        <div className="roman-grand-total">
                            <span>Estimated Total Price</span>
                            <strong>{formatPrice(calculation.total)}</strong>
                            <small>Inclusive of selected options</small>
                        </div>

                        <button
                            className="roman-whatsapp-button"
                            type="button"
                            onClick={sendWhatsApp}
                            disabled={area <= 0}
                        >
                            Request on WhatsApp ↗
                        </button>

                        <button
                            className="roman-reset-button"
                            type="button"
                            onClick={resetCalculator}
                        >
                            ↻ Reset Calculator
                        </button>

                        <div className="roman-summary-footer">
                            <span>✦</span>
                            <p>Creative Spaces, Happy Faces.</p>
                            <small>Siventhra Interior & Decors</small>
                        </div>
                    </div>
                </aside>

            </section>

            <section className="roman-bottom-banner">
                <div>
                    <span>LET'S TRANSFORM YOUR WINDOWS</span>
                    <h2>Beautiful Windows Begin With Siventhra.</h2>
                    <p>Custom designs, quality materials and professional service.</p>
                </div>
                <a href="tel:6383431936">Contact Us ↗</a>
            </section>

        </div>
    );
};

export default RomanBlinds;
