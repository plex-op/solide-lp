import React, { useEffect, useRef, useState } from 'react';

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const phoneNumber = import.meta.env.VITE_PHONE_NUMBER || '';
const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT || '';
const heroVideoUrl = import.meta.env.VITE_HERO_VIDEO_URL || '';
const testimonialVideos = [
  import.meta.env.VITE_TESTIMONIAL_VIDEO_1 || '',
  import.meta.env.VITE_TESTIMONIAL_VIDEO_2 || '',
  import.meta.env.VITE_TESTIMONIAL_VIDEO_3 || '',
];
const whatsappConfigured = /^\d{10,15}$/.test(whatsappNumber);

const products = [
  { title: 'Ready-to-use stringing machines', options: '3 machine options', install: 'No installation needed', tone: 'red', model: 'Badminton Stringing Machine' },
  { title: 'Stringing machines requiring installation', options: '2 machine options', install: 'Installation required', tone: 'light', model: 'Badminton Stringing Machine' },
  { title: 'Badminton serving machine', options: '1 machine option', install: 'Installation required', tone: 'dark', model: 'Badminton Serving Machine' },
];

const initialForm = { name: '', mobile: '', city: '', product: '', notes: '' };

function MachineIllustration({ variation = 0 }) {
  return (
    <svg
      className={`machine-art machine-art-${variation}`}
      viewBox="0 0 520 420"
      role="img"
      aria-label="Illustration of a professional badminton stringing machine"
    >
      <defs>
        <linearGradient id={`machine-body-${variation}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#383838" />
          <stop offset="1" stopColor="#111" />
        </linearGradient>
        <radialGradient id={`machine-glow-${variation}`}>
          <stop offset="0" stopColor="#1769ff" stopOpacity=".42" />
          <stop offset="1" stopColor="#1769ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="272" cy="363" rx="190" ry="28" fill="#000" opacity=".42" />
      <circle cx="330" cy="165" r="155" fill={`url(#machine-glow-${variation})`} />
      <g fill="none" stroke="#d7d7d7" strokeWidth="5">
        <ellipse cx="334" cy="151" rx="72" ry="93" transform="rotate(22 334 151)" />
        <path d="M296 233l-46 95m60-103-36 107m50-113-26 117m39-125-17 123m29-132-7 131M257 111l139 72m-147-42 137 72m-127-99 139 71m-123-99 139 71m-105-108 127 66" opacity=".5" />
        <path d="M296 237l-55 99m68-104-44 111" stroke="#1769ff" strokeWidth="7" />
      </g>
      <path d="M177 332h228l42 25v21H146v-21z" fill={`url(#machine-body-${variation})`} stroke="#555" strokeWidth="3" />
      <path d="M211 329l26-84h89l26 84z" fill={`url(#machine-body-${variation})`} stroke="#666" strokeWidth="3" />
      <rect x="248" y="266" width="68" height="37" rx="3" fill="#111" stroke="#777" strokeWidth="2" />
      <rect x="256" y="273" width="52" height="21" rx="2" fill="#d7f0e2" />
      <path d="M267 285h9l5-7 6 11 5-6h8" fill="none" stroke="#159956" strokeWidth="2" />
      <path d="M155 377h20l-5 16h-11zm251 0h20l-5 16h-11z" fill="#111" stroke="#666" strokeWidth="2" />
      <path d="M176 340h33v10h-33zm194 0h33v10h-33z" fill="#1769ff" />
      <path d="M100 176h127m-116-12v24m104-24v24" fill="none" stroke="#1769ff" strokeWidth="8" strokeLinecap="round" />
      <circle cx="215" cy="176" r="13" fill="#222" stroke="#aaa" strokeWidth="4" />
      <path d="M85 133v86m-13-77h25m-25 68h25" fill="none" stroke="#777" strokeWidth="5" strokeLinecap="round" />
      <text x="271" y="325" fill="#eee" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" letterSpacing="2">SOLIDE</text>
    </svg>
  );
}

function TopBoxIllustration() {
  return (
    <svg className="topbox-art" viewBox="0 0 520 330" role="img" aria-label="Illustration of a motorcycle top box">
      <ellipse cx="270" cy="278" rx="190" ry="19" fill="#000" opacity=".4" />
      <path d="M138 188c12-71 59-107 139-107h104c36 0 64 21 75 55l20 61c4 13-6 26-20 26H156c-15 0-22-15-18-35z" fill="#222" stroke="#777" strokeWidth="5" />
      <path d="M179 175c10-48 41-72 99-72h99c21 0 38 11 45 30l15 42z" fill="#393939" />
      <path d="M147 190h320v24H147z" fill="#1769ff" />
      <path d="M170 220h278l-13 25H183z" fill="#141414" stroke="#555" strokeWidth="3" />
      <path d="M208 246v17m210-17v17" stroke="#999" strokeWidth="8" strokeLinecap="round" />
      <path d="M232 129h148" stroke="#555" strokeWidth="4" />
      <circle cx="159" cy="196" r="8" fill="#f3f3f3" />
      <circle cx="450" cy="196" r="8" fill="#f3f3f3" />
      <path d="M260 97h60" stroke="#1769ff" strokeWidth="5" strokeLinecap="round" />
      <text x="277" y="163" fill="#eee" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" letterSpacing="3">SOLIDE</text>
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
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  const chooseProduct = (product) => setForm((current) => ({ ...current, product }));

  const openEnquiry = (product) => {
    if (product) chooseProduct(product);
    setErrors({});
    setSubmitError('');
    setSubmitted(false);
    triggerRef.current = document.activeElement;
    setIsEnquiryOpen(true);
  };

  const closeEnquiry = () => setIsEnquiryOpen(false);

  useEffect(() => {
    if (!isEnquiryOpen) {
      triggerRef.current?.focus();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTarget = submitted
      ? modalRef.current?.querySelector('.success-panel')
      : modalRef.current?.querySelector('input');
    focusTarget?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeEnquiry();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEnquiryOpen, submitted]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitError('');
  };

  const submitEnquiry = async (event) => {
    event.preventDefault();
    const mobile = form.mobile.replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your full name.';
    if (!/^[6-9]\d{9}$/.test(mobile)) nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (form.city.trim().length < 2) nextErrors.city = 'Enter your city and state.';
    if (!form.product) nextErrors.product = 'Select a product.';
    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const enquiry = { ...form, name: form.name.trim(), mobile, city: form.city.trim(), notes: form.notes.trim() };
    if (formEndpoint) {
      try {
        const response = await fetch(formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(enquiry),
        });
        if (!response.ok) throw new Error(`Enquiry service returned ${response.status}.`);
        setSubmitted(true);
      } catch (error) {
        console.error('Unable to submit enquiry:', error);
        setSubmitError('We could not send your enquiry. Please try WhatsApp or call our team.');
      }
      return;
    }

    if (whatsappConfigured) {
      const message = [
        "Hi Solide International, I'd like product details.",
        `Name: ${enquiry.name}`,
        `Mobile: ${enquiry.mobile}`,
        `City / State: ${enquiry.city}`,
        `Product: ${enquiry.product}`,
        enquiry.notes ? `Requirements: ${enquiry.notes}` : '',
      ].filter(Boolean).join('\n');
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      return;
    }

    setSubmitError('Enquiries are not connected yet. Please configure a form endpoint or WhatsApp number before launch.');
  };

  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Solide International, I'd like product details.")}`
    : '#enquiry';
  const enquiringAboutTopBox = form.product === 'Motorcycle Top Box';

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="logo" href="#hero" aria-label="Solide International home">
            <img className="brand-mark" src="/images/solide-logo.jpg" alt="" />
            <span className="logo-wordmark">SOLIDE<span className="logo-dot">.</span> INTERNATIONAL</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#buying-guide">How to buy</a>
            <button className="button button-small" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>Enquire now</button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> Solide International · Pan-India enquiries</p>
              <h1>Badminton stringing machines.<span>Enquire from anywhere in India.</span></h1>
              <p className="hero-lead">
                For academies, sports shops and stringing businesses across India. Ask our team for
                machine options, installation details and pricing.
              </p>
              <div className="price"><span>Machine pricing starts at</span><strong>₹1,55,000</strong></div>
              <ul className="benefits">
                <li>Machine + 10 strings</li>
                <li>5 T-shirts on qualifying machines</li>
              </ul>
              <div className="button-row">
                <button className="button" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>Enquire now <span aria-hidden="true">↗</span></button>
                <a className="button button-outline" href="#products">Compare machines</a>
              </div>
              <p className="hero-footnote">Enquire from anywhere in India. We’ll help you compare your options.</p>
            </div>
            <div className="hero-visual">
              <div className="visual-topline"><span>STRINGING MACHINE VIDEO</span><span>SOLIDE / 01</span></div>
              {heroVideoUrl ? (
                <video
                  className="hero-video"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Solide badminton stringing machine demonstration"
                >
                  <source src={heroVideoUrl} />
                  Your browser does not support video playback.
                </video>
              ) : (
                <div className="hero-video-placeholder" role="img" aria-label="Placeholder for a Solide stringing machine demonstration video">
                  <MachineIllustration />
                  <span className="video-placeholder-label">Stringing machine demonstration</span>
                </div>
              )}
              <div className="hero-offer">
                <div><span className="caption-dot" /><strong>Eligible machine purchase package</strong></div>
                <span>Machine + 10 strings + 5 T-shirts</span>
              </div>
            </div>
          </div>
        </section>

        <div className="confidence-strip">
          <div className="wrap confidence-items">
            <div><span>01</span><strong>Multiple machine options</strong></div>
            <div><span>02</span><strong>Demo &amp; live experience on request</strong></div>
            <div><span>03</span><strong>Enquiries accepted from across India</strong></div>
          </div>
        </div>

        <section className="about section-pad" id="about">
          <div className="wrap about-grid">
            <div>
              <p className="eyebrow eyebrow-dark">About Solide International</p>
              <h2>Your partner for professional badminton stringing.</h2>
            </div>
            <div className="about-copy">
              <p>
                Solide International offers professional badminton stringing machines for academies,
                sports shops and stringing professionals. We accept enquiries from across India and
                can help you check model details, installation needs and pricing. Motorcycle top boxes
                are also available.
              </p>
              <div className="trust-grid">
                <div><strong>01</strong><span>Professional equipment</span></div>
                <div><strong>02</strong><span>Value-added packages</span></div>
                <div><strong>03</strong><span>Multiple machine options</span></div>
                <div><strong>04</strong><span>Pan-India support</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="products section-pad" id="products">
          <div className="wrap">
            <div className="section-heading">
              <div>
                  <p className="eyebrow eyebrow-dark">Find your setup</p>
                  <h2>Compare the stringing machine options.</h2>
              </div>
                <p>Installation requirements vary by model. Ask us for model names, specifications and a quotation.</p>
            </div>
            <div className="product-grid">
              {products.map((item, index) => (
                <article className="product-card" key={item.title}>
                  <div className={`product-visual product-visual-${item.tone}`}>
                    <span className="product-number">{item.options}</span>
                    <MachineIllustration variation={index % 2} />
                    <span className="install-label">{item.install}</span>
                  </div>
                  <div className="product-info">
                    <span className="product-category">{index === 2 ? 'BADMINTON TRAINING EQUIPMENT' : 'BADMINTON STRINGING EQUIPMENT'}</span>
                    <h3>{item.title}</h3>
                    <span className="model-name">Ask us for available models, specifications and pricing.</span>
                    <button className="product-action" type="button" onClick={() => openEnquiry(item.model)}>Ask about this option <span aria-hidden="true">↗</span></button>
                  </div>
                </article>
              ))}
            </div>

            <div className="why-grid">
              <article className="why-card">
                <span className="why-number">01</span>
                <h3>Demo &amp; live experience</h3>
                <p>See the machine in action before you decide. Ask our team about a product demo.</p>
                <button className="text-action" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>Request a demo <span>↗</span></button>
              </article>
              <article className="why-card">
                <span className="why-number">02</span>
                <h3>Stringing machine value</h3>
                <p>Professional equipment with 10 strings and 5 T-shirts included with every qualifying machine.</p>
                <button className="text-action" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>Get machine details <span>↗</span></button>
              </article>
              <article className="why-card">
                <span className="why-number">03</span>
                <h3>Business value</h3>
                <p>Offer stringing as an on-site service for your academy, sports shop or stringing business.</p>
                <button className="text-action" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>Talk to our team <span>↗</span></button>
              </article>
            </div>

            <div className="package-panel" id="purchase-package">
              <div className="package-copy">
                <p className="eyebrow">A value-added purchase package</p>
                <h3>Get more from<br /><span>your machine purchase.</span></h3>
                <p>Machine pricing starts at <strong>₹1,55,000</strong>. The included extras apply to qualifying machines; confirm model and package availability with our team.</p>
              </div>
              <div className="package-items">
                <div><span>01</span><strong>Badminton stringing machine</strong></div>
                <div><span>02</span><strong>10 strings included</strong></div>
                <div><span>03</span><strong>5 T-shirts included on qualifying machines</strong></div>
                <button className="button" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>Ask about the package <span aria-hidden="true">↗</span></button>
              </div>
            </div>

            <div className="topbox-panel" id="topboxes">
              <div className="topbox-visual"><TopBoxIllustration /><span>SMART STORAGE / SI</span></div>
              <div className="topbox-copy">
                <p className="eyebrow">More from Solide</p>
                <h2>Smart storage solutions for every ride.</h2>
                <p>Practical motorcycle top boxes designed to provide additional storage and convenience for everyday rides and long-distance journeys.</p>
                <ul>
                  <li>Practical storage solutions</li>
                  <li>Functional design</li>
                  <li>Multiple product options</li>
                  <li>Enquiry assistance</li>
                </ul>
                <button className="button" type="button" onClick={() => openEnquiry('Motorcycle Top Box')}>Enquire about top boxes <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </div>
        </section>

        <section className="buying-guide section-pad" id="buying-guide">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow eyebrow-dark">A straightforward buying process</p>
                <h2>From enquiry to the right machine.</h2>
              </div>
              <p>Get the information you need before choosing a machine. Our team can help you compare your options.</p>
            </div>
            <div className="buying-steps">
              <article><span>01</span><h3>Tell us what you need</h3><p>Share your location, expected usage and any installation questions.</p></article>
              <article><span>02</span><h3>Review your options</h3><p>Ask for available models, specifications, installation needs and current pricing.</p></article>
              <article><span>03</span><h3>Confirm the package</h3><p>Check whether the machine you choose qualifies for the included strings and T-shirts.</p></article>
            </div>
            <button className="button buying-cta" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>Get help choosing a machine <span aria-hidden="true">↗</span></button>
          </div>
        </section>

        <section className="testimonials section-pad" id="testimonials">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow eyebrow-dark">Customer video stories</p>
                <h2>Hear from the badminton community.</h2>
              </div>
              <p>Watch customers share their experience with Solide stringing machines.</p>
            </div>
            <div className="testimonial-grid">
              {testimonialVideos.map((videoUrl, index) => (
                <article className="testimonial-card" key={`video-${index + 1}`}>
                  <div className="testimonial-video-frame">
                    {videoUrl ? (
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`Customer testimonial video ${index + 1}`}
                      >
                        <source src={videoUrl} />
                        Your browser does not support video playback.
                      </video>
                    ) : (
                      <div className="testimonial-video-placeholder" role="img" aria-label={`Customer testimonial video ${index + 1} placeholder`}>
                        <span className="video-play-icon" aria-hidden="true" />
                        <span>Customer video {String(index + 1).padStart(2, '0')}</span>
                      </div>
                    )}
                  </div>
                  <div className="testimonial-card-caption">
                    <span>VIDEO TESTIMONIAL</span>
                    <strong>Customer story {String(index + 1).padStart(2, '0')}</strong>
                  </div>
                </article>
              ))}
            </div>
            <p className="testimonial-note">Add real customer recordings to the video paths in <code>.env</code> before publishing.</p>
          </div>
        </section>

        <section className="enquiry section-pad" id="enquiry">
          <div className="wrap enquiry-grid">
            <div className="enquiry-copy">
              <p className="eyebrow">Talk to Solide</p>
              <h2>{enquiringAboutTopBox ? 'Looking for a motorcycle top box?' : 'Ready to find your stringing machine?'}</h2>
              <p>{enquiringAboutTopBox
                ? 'Tell us what you need and ask our team about top box options, availability and pricing.'
                : 'Request model details, installation information and a price quotation. We’ll use your details to respond to this enquiry.'}</p>
              <div className="contact-links">
                {whatsappConfigured && (
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    <span className="contact-icon"><WhatsAppIcon /></span>
                    <span><small>QUICK RESPONSE</small><strong>Chat on WhatsApp</strong></span>
                    <span className="contact-arrow">↗</span>
                  </a>
                )}
                {phoneNumber && phoneNumber.includes('X') === false && (
                  <a href={`tel:${phoneNumber}`}>
                    <span className="contact-icon phone-icon" aria-hidden="true">＋</span>
                    <span><small>CALL OUR TEAM</small><strong>{phoneNumber}</strong></span>
                    <span className="contact-arrow">↗</span>
                  </a>
                )}
              </div>
            </div>

            <div className="enquiry-cta-card">
              <span className="enquiry-card-label">NO OBLIGATION TO BUY</span>
              <h3>Get machine details &amp; pricing.</h3>
              <p>Tell us what you need. We’ll help with model options, installation details and a quotation.</p>
              <button className="button" type="button" onClick={() => openEnquiry(enquiringAboutTopBox ? 'Motorcycle Top Box' : 'Badminton Stringing Machine')}>
                Open enquiry form <span aria-hidden="true">↗</span>
              </button>
              <small>Enquiries accepted from across India</small>
            </div>
          </div>
          <footer className="wrap site-footer">
            <a className="logo" href="#hero">
              <img className="brand-mark" src="/images/solide-logo.jpg" alt="" />
              <span className="logo-wordmark">SOLIDE<span className="logo-dot">.</span> INTERNATIONAL</span>
            </a>
            <span>© {new Date().getFullYear()} Solide International. All rights reserved.</span>
            <span>Badminton Stringing Machines &amp; Motorcycle Top Boxes · Pan-India enquiries</span>
          </footer>
        </section>
      </main>

      {isEnquiryOpen && (
        <div
          className="enquiry-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEnquiry();
          }}
        >
          <section className="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-dialog-title" ref={modalRef}>
            <div className="modal-heading">
              <div>
                <p className="eyebrow eyebrow-dark">Solide International · Pan-India enquiries</p>
                <h2 id="enquiry-dialog-title">{enquiringAboutTopBox ? 'Request top box details' : 'Request machine details'}</h2>
              </div>
              <button className="modal-close" type="button" onClick={closeEnquiry} aria-label="Close enquiry form">×</button>
            </div>
            {submitted ? (
              <div className="success-panel" role="status" tabIndex="-1">
                <span className="success-check">✓</span>
                <p className="eyebrow eyebrow-dark">Thank you</p>
                <h3>{formEndpoint ? 'Your enquiry is submitted.' : 'Your enquiry is ready in WhatsApp.'}</h3>
                <p>{formEndpoint ? 'Our team will contact you with product information, availability and pricing.' : 'Please send the prepared message in WhatsApp so our team can get back to you.'}</p>
                {!formEndpoint && <button className="text-button" type="button" onClick={() => setSubmitted(false)}>Back to the form</button>}
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={submitEnquiry} noValidate>
                <p className="form-intro">{enquiringAboutTopBox ? 'Tell us what you need for your motorcycle.' : 'Get model options, installation details and a quotation.'}</p>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">Full name</label>
                    <input id="name" name="name" autoComplete="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
                    {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="mobile">Mobile number</label>
                    <input id="mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number" value={form.mobile} onChange={updateField} aria-invalid={Boolean(errors.mobile)} aria-describedby={errors.mobile ? 'mobile-error' : undefined} />
                    {errors.mobile && <span className="field-error" id="mobile-error">{errors.mobile}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="city">City / state</label>
                    <input id="city" name="city" autoComplete="address-level2" value={form.city} onChange={updateField} aria-invalid={Boolean(errors.city)} aria-describedby={errors.city ? 'city-error' : undefined} />
                    {errors.city && <span className="field-error" id="city-error">{errors.city}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="product">Interested product</label>
                    <select id="product" name="product" value={form.product} onChange={updateField} aria-invalid={Boolean(errors.product)} aria-describedby={errors.product ? 'product-error' : undefined}>
                      <option value="">Select a product</option>
                      <option>Badminton Stringing Machine</option>
                      <option>Motorcycle Top Box</option>
                    </select>
                    {errors.product && <span className="field-error" id="product-error">{errors.product}</span>}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="notes">Additional requirements <span>(optional)</span></label>
                  <textarea id="notes" name="notes" rows="3" value={form.notes} onChange={updateField} />
                </div>
                {submitError && <p className="submit-error" role="alert">{submitError}</p>}
                <button className="button form-submit" type="submit">Request a quotation <span aria-hidden="true">↗</span></button>
                <p className="privacy-note">No obligation to buy. Your details are used only to respond to your enquiry.</p>
              </form>
            )}
          </section>
        </div>
      )}

      <div className={`mobile-sticky-bar${whatsappConfigured ? ' has-whatsapp' : ''}`}>
        {whatsappConfigured && (
          <a className="mobile-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
        )}
        <button className="button" type="button" onClick={() => openEnquiry('Badminton Stringing Machine')}>
          Enquire now <span aria-hidden="true">↗</span>
        </button>
      </div>

      {whatsappConfigured && (
        <a
          className="whatsapp-float"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Solide International on WhatsApp"
        >
          <WhatsAppIcon /><span>WhatsApp</span>
        </a>
      )}
    </>
  );
}

export default App;
