import React, { useEffect, useState } from "react";

const whatsappNumber = "919710222200";
const phoneDisplay = "+91 97102 22200";
const phoneHref = "+919710222200";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Solide International, I'd like product details.")}`;

const readyMachines = [
  {
    name: "Siboasi Badminton Stringing Machine",
    detail: "Advanced badminton stringing machine.",
    mark: "01",
    image: "/images/1.png",
    imageAlt: "Siboasi badminton stringing machine advertisement",
  },
  {
    name: "SOLIDE M9 ELECTRONIC BADMINTON STRINGING MACHINE",
    detail: "Electronic stringing machine, floor stand.",
    mark: "M9",
    image: "/images/2.png",
    imageAlt: "SOLIDE M9 computerized stringing machine advertisement",
  },
  {
    name: "Electronic Badminton Stringing Machine with Tennis Head",
    detail: "Professional tension head.",
    mark: "PRO",
    image: "/images/3.png",
    imageAlt: "Electronic badminton stringing machine advertisement",
  },
];

const installMachines = [
  {
    name: "Siboasi S3169",
    detail: "Digital display, badminton and tennis.",
    mark: "S3169",
    image: "/images/4.png",
    imageAlt: "Siboasi S3169 computerized stringing machine advertisement",
  },
  {
    name: "Siboasi H6",
    detail: "Digital tension display.",
    mark: "H6",
    image: "/images/5.png",
    imageAlt: "Siboasi H6 professional stringing machine advertisement",
  },
];

function MachineIllustration({ compact = false }) {
  return (
    <svg
      className={`machine-art${compact ? " machine-art-compact" : ""}`}
      viewBox="0 0 520 420"
      role="img"
      aria-label="Professional badminton stringing machine"
    >
      <defs>
        <linearGradient id="machineSteel" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#454545" />
          <stop offset="1" stopColor="#111" />
        </linearGradient>
        <radialGradient id="machineGlow">
          <stop offset="0" stopColor="#1769ff" stopOpacity=".5" />
          <stop offset="1" stopColor="#1769ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="272" cy="363" rx="190" ry="28" fill="#000" opacity=".42" />
      <circle cx="330" cy="165" r="155" fill="url(#machineGlow)" />
      <g fill="none" stroke="#d7d7d7" strokeWidth="5">
        <ellipse
          cx="334"
          cy="151"
          rx="72"
          ry="93"
          transform="rotate(22 334 151)"
        />
        <path
          d="M296 233l-46 95m60-103-36 107m50-113-26 117m39-125-17 123m29-132-7 131M257 111l139 72m-147-42 137 72m-127-99 139 71m-123-99 139 71"
          opacity=".5"
        />
        <path
          d="M296 237l-55 99m68-104-44 111"
          stroke="#1769ff"
          strokeWidth="7"
        />
      </g>
      <path
        d="M177 332h228l42 25v21H146v-21z"
        fill="url(#machineSteel)"
        stroke="#555"
        strokeWidth="3"
      />
      <path
        d="M211 329l26-84h89l26 84z"
        fill="url(#machineSteel)"
        stroke="#666"
        strokeWidth="3"
      />
      <rect
        x="248"
        y="266"
        width="68"
        height="37"
        rx="3"
        fill="#111"
        stroke="#777"
        strokeWidth="2"
      />
      <rect x="256" y="273" width="52" height="21" rx="2" fill="#d7f0e2" />
      <path
        d="M267 285h9l5-7 6 11 5-6h8"
        fill="none"
        stroke="#159956"
        strokeWidth="2"
      />
      <path
        d="M155 377h20l-5 16h-11zm251 0h20l-5 16h-11z"
        fill="#111"
        stroke="#666"
        strokeWidth="2"
      />
      <path d="M176 340h33v10h-33zm194 0h33v10h-33z" fill="#1769ff" />
      <text
        x="271"
        y="325"
        fill="#eee"
        fontFamily="Arial"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2"
      >
        SOLIDE
      </text>
    </svg>
  );
}

function TopBoxIllustration() {
  return (
    <svg
      className="topbox-art"
      viewBox="0 0 520 330"
      role="img"
      aria-label="Motorcycle top box"
    >
      <ellipse cx="270" cy="278" rx="190" ry="19" fill="#000" opacity=".4" />
      <path
        d="M138 188c12-71 59-107 139-107h104c36 0 64 21 75 55l20 61c4 13-6 26-20 26H156c-15 0-22-15-18-35z"
        fill="#222"
        stroke="#777"
        strokeWidth="5"
      />
      <path
        d="M179 175c10-48 41-72 99-72h99c21 0 38 11 45 30l15 42z"
        fill="#393939"
      />
      <path d="M147 190h320v24H147z" fill="#1769ff" />
      <path
        d="M170 220h278l-13 25H183z"
        fill="#141414"
        stroke="#555"
        strokeWidth="3"
      />
      <path
        d="M208 246v17m210-17v17"
        stroke="#999"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <text
        x="277"
        y="163"
        fill="#eee"
        fontFamily="Arial"
        fontSize="14"
        fontWeight="700"
        letterSpacing="3"
      >
        SOLIDE
      </text>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.7.7-1 1.5-1 2.4.1 1.1.5 2.1 1.2 3 1.3 1.7 2.9 2.9 4.9 3.6 1.2.4 1.8.3 2.3.2.7-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2s-.3-.2-.6-.3z" />
    </svg>
  );
}

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    userType: "",
    interest: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedImage]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Enter your name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10)))
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
    if (form.city.trim().length < 2) nextErrors.city = "Enter your city.";
    if (!form.userType) nextErrors.userType = "Choose who you are.";
    if (!form.interest) nextErrors.interest = "Choose an interest.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const message = [
      "Hi Solide International, I'd like details.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `City: ${form.city}`,
      `I am a: ${form.userType}`,
      `Interested in: ${form.interest}`,
      form.message ? `Message: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setStatus(
      "Your enquiry is ready in WhatsApp. Please send the prepared message.",
    );
  };

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a
            className="logo"
            href="#hero"
            aria-label="Solide International home"
          >
            <img src="/images/solide-logo.jpg" alt="" />
            <span>
              SOLIDE<span>.</span> INTERNATIONAL
            </span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#machines">Machines</a>
            <a href="#how-to-buy">How to buy</a>
            <a href="#enquiry">Enquire</a>
            <a className="header-call" href={`tel:${phoneHref}`}>
              Call {phoneDisplay}
            </a>
            <a className="button button-small" href="#enquiry">
              Get a Quote
            </a>
          </nav>
          <a className="mobile-quote" href="#enquiry">
            Get Quote
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span />
                SOLIDE INTERNATIONAL · PAN-INDIA
              </p>
              <h1>BADMINTON STRINGING MACHINES.</h1>
              <p className="hero-line">SEE IT RUN BEFORE YOU BUY.</p>
              <p className="hero-lead">
                For academies, sports shops and stringing businesses across
                India.
              </p>
              <div className="price">
                <span>Machines from</span>
                <strong>₹1,55,000</strong>
              </div>
              <ul className="benefits">
                <li>Machine + 10 strings</li>
                <li>5 T-shirts on qualifying machines</li>
              </ul>
              <div className="button-row">
                <a className="button" href="#enquiry">
                  Get a Quote
                </a>
                <a className="button button-outline" href="#machines">
                  Book a Demo
                </a>
                <a
                  className="button button-whatsapp"
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
              <p className="hero-note">Enquiries accepted from across India.</p>
            </div>
            <div className="hero-visual">
              <div className="visual-top">
                <span>LIVE DEMONSTRATION</span>
                <span>SOLIDE / 01</span>
              </div>
              <div className="hero-visual-stage">
                <video
                  className="hero-video"
                  src="/videos/gemini-generated-video-16.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Solide stringing machine demonstration"
                />
              </div>
              <div className="hero-offer">
                <span className="caption-dot" />
                <strong>See it run before you buy</strong>
              </div>
            </div>
          </div>
        </section>

        <div className="trust-strip">
          <div className="wrap trust-items">
            <div>Multiple machine options</div>
            <div>Demo on request</div>
            <div>PAN-India enquiries</div>
          </div>
        </div>

        <section className="about section-pad" id="about">
          <div className="wrap about-grid">
            <div>
              <p className="eyebrow eyebrow-dark">About Solide International</p>
              <h2>Professional stringing machines, supplied direct.</h2>
            </div>
            <div className="about-copy">
              <p>
                Solide International supplies badminton stringing machines to
                academies, sports shops and stringing professionals. Get model
                details, installation needs and pricing in one enquiry.
              </p>
              <ul className="trust-grid">
                <li>Professional equipment</li>
                <li>Package with strings and T-shirts</li>
                <li>Demo on request</li>
                <li>PAN-India support</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="machines section-pad" id="machines">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow eyebrow-dark">Machine range</p>
                <h2>Find the right machine.</h2>
              </div>
              <p>
                Installation needs vary by model. Each card shows what applies.
              </p>
            </div>

            <div className="machine-group">
              <h3>
                <span>01</span>Ready to use <small>No installation</small>
              </h3>
              <div className="machine-grid ready-grid">
                {readyMachines.map((machine) => (
                  <article className="machine-card" key={machine.name}>
                    <div className="machine-visual">
                      <span>{machine.mark}</span>
                      {machine.image ? (
                        <button
                          className="machine-photo-button"
                          type="button"
                          onClick={() =>
                            setSelectedImage({
                              src: machine.image,
                              alt: machine.imageAlt,
                            })
                          }
                          aria-label={`View ${machine.imageAlt} full size`}
                        >
                          <img
                            className="machine-photo"
                            src={machine.image}
                            alt={machine.imageAlt}
                          />
                        </button>
                      ) : (
                        <MachineIllustration compact />
                      )}
                    </div>
                    <div className="machine-info">
                      <span className="status">Ready to use</span>
                      <h4>{machine.name}</h4>
                      <p>{machine.detail}</p>
                      <a href="#enquiry" className="text-action">
                        Get Quote <b>↗</b>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="machine-group install-group">
              <h3>
                <span>02</span>Installation required <small>Setup needed</small>
              </h3>
              <div className="machine-grid install-grid">
                {installMachines.map((machine) => (
                  <article className="machine-card" key={machine.name}>
                    <div className="machine-visual">
                      <span>{machine.mark}</span>
                      {machine.image ? (
                        <button
                          className="machine-photo-button"
                          type="button"
                          onClick={() =>
                            setSelectedImage({
                              src: machine.image,
                              alt: machine.imageAlt,
                            })
                          }
                          aria-label={`View ${machine.imageAlt} full size`}
                        >
                          <img
                            className="machine-photo"
                            src={machine.image}
                            alt={machine.imageAlt}
                          />
                        </button>
                      ) : (
                        <MachineIllustration compact />
                      )}
                    </div>
                    <div className="machine-info">
                      <span className="status status-install">
                        Installation required
                      </span>
                      <h4>{machine.name}</h4>
                      <p>{machine.detail}</p>
                      <a href="#enquiry" className="text-action">
                        Get Quote <b>↗</b>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="value-grid">
              <article>
                <span>01</span>
                <h3>Demo &amp; Live Experience</h3>
                <p>See it in action before you decide.</p>
                <a href="#enquiry">
                  Request a demo <b>→</b>
                </a>
              </article>
              <article>
                <span>02</span>
                <h3>Machine Value</h3>
                <p>10 strings and 5 T-shirts on qualifying machines.</p>
                <a href="#enquiry">
                  Get details <b>→</b>
                </a>
              </article>
              <article>
                <span>03</span>
                <h3>Business Value</h3>
                <p>Add stringing as a paid service.</p>
                <a href="#enquiry">
                  Talk to us <b>→</b>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="package-section section-pad">
          <div className="wrap package-panel">
            <div className="package-copy">
              <p className="eyebrow">
                <span />
                Machine package
              </p>
              <h2>MORE WITH EVERY MACHINE.</h2>
              <p>
                From <strong>₹1,55,000</strong>. Extras apply to qualifying
                machines. Confirm your model with us.
              </p>
            </div>
            <div className="package-list">
              <div>
                <span>01</span>
                <strong>Stringing machine</strong>
              </div>
              <div>
                <span>02</span>
                <strong>10 strings</strong>
              </div>
              <div>
                <span>03</span>
                <strong>5 T-shirts</strong>
              </div>
              <a className="button" href="#enquiry">
                Ask About the Package
              </a>
            </div>
          </div>
        </section>

        {/* 
        <section className="topbox-section section-pad">
          <div className="wrap topbox-panel">
            <div className="topbox-visual">
              <img
                className="topbox-photo"
                src="/images/rugged-black-motorcycle-top-case.png"
                alt="Rugged black motorcycle top case"
              />
            </div>
            <div className="topbox-copy">
              <p className="eyebrow eyebrow-dark">Solide storage</p>
              <h2>MOTORCYCLE TOP BOXES.</h2>
              <p>Added storage for daily rides and long journeys.</p>
              <a className="button" href="#enquiry">
                Enquire About Top Boxes
              </a>
            </div>
          </div>
        </section>
        */}

        <section className="buying section-pad" id="how-to-buy">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow eyebrow-dark">Simple process</p>
                <h2>THREE STEPS TO YOUR MACHINE.</h2>
              </div>
            </div>
            <div className="buying-steps">
              <article>
                <span>01</span>
                <h3>Tell us</h3>
                <p>Your location and how you'll use it.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Compare</h3>
                <p>Models, specs, installation and pricing.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Confirm</h3>
                <p>Your machine and package.</p>
              </article>
            </div>
            <a className="button buying-cta" href="#enquiry">
              Get Help Choosing
            </a>
          </div>
        </section>

        <section className="enquiry section-pad" id="enquiry">
          <div className="wrap enquiry-grid">
            <div className="enquiry-copy">
              <p className="eyebrow">
                <span />
                Product enquiry
              </p>
              <h2>GET DETAILS &amp; PRICING.</h2>
              <p>No obligation to buy.</p>
              <div className="contact-links">
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <span className="contact-icon">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <small>QUICK RESPONSE</small>
                    <strong>WhatsApp</strong>
                  </span>
                  <b>↗</b>
                </a>
                <a href={`tel:${phoneHref}`}>
                  <span className="contact-icon phone">＋</span>
                  <span>
                    <small>CALL US</small>
                    <strong>{phoneDisplay}</strong>
                  </span>
                  <b>↗</b>
                </a>
              </div>
            </div>

            <form className="enquiry-form" onSubmit={submitEnquiry} noValidate>
              {status && (
                <p className="form-success" role="status">
                  {status}
                </p>
              )}
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span>{errors.name}</span>}
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone/WhatsApp</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span>{errors.phone}</span>}
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.city)}
                  />
                  {errors.city && <span>{errors.city}</span>}
                </div>
                <div className="field">
                  <label htmlFor="userType">I am a</label>
                  <select
                    id="userType"
                    name="userType"
                    value={form.userType}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.userType)}
                  >
                    <option value="">Select</option>
                    <option>Academy</option>
                    <option>Shop</option>
                    <option>Stringer</option>
                    <option>Individual</option>
                  </select>
                  {errors.userType && <span>{errors.userType}</span>}
                </div>
              </div>
              <div className="field">
                <label htmlFor="interest">Interested in</label>
                <select
                  id="interest"
                  name="interest"
                  value={form.interest}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.interest)}
                >
                  <option value="">Select</option>
                  <option>Stringing machine</option>
                  <option>Top box</option>
                </select>
                {errors.interest && <span>{errors.interest}</span>}
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={updateField}
                />
              </div>
              <button className="button form-submit" type="submit">
                Request Callback
              </button>
              <p className="consent">
                By submitting, you agree to be contacted about this enquiry.{" "}
                <a href="#privacy">Privacy Policy</a>
              </p>
            </form>
          </div>
        </section>
      </main>

      {selectedImage && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full-size machine image"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="image-lightbox-close"
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close full-size image"
            autoFocus
          >
            ×
          </button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      <footer className="site-footer" id="privacy">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-title">CONTACT US</p>
            <a href="mailto:info.msaleem@gmail.com">info.msaleem@gmail.com</a>
            <a href={`tel:${phoneHref}`}>+91 97102 22200</a>
          </div>
          <address>
            No. 33, Saraswathi Nagar 3rd Street,
            <br />
            Alwarthirunagar, Chennai – 600087
          </address>
          <div className="footer-end">
            <a href="#privacy">Privacy Policy</a>
            <span>© 2026 Solide International</span>
          </div>
        </div>
      </footer>

      <div className="mobile-bar">
        <a href={whatsappHref} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a className="button" href="#enquiry">
          Get a Quote
        </a>
      </div>
    </>
  );
}

export default App;
