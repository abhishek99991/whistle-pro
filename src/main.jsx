import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaPhoneVolume } from "react-icons/fa";
import { toast } from "react-toastify";

import image1 from "../src/AI-Expand.png";

const API_URL = "https://fakestoreapi.com/products?limit=8";

const beforeAfter = [
  [
    "https://picsum.photos/id/64/240/180",
    "https://picsum.photos/id/65/240/180",
  ],
  [
    "https://picsum.photos/id/338/240/180",
    "https://picsum.photos/id/342/240/180",
  ],
  [
    "https://picsum.photos/id/447/240/180",
    "https://picsum.photos/id/453/240/180",
  ],
  [
    "https://picsum.photos/id/669/240/180",
    "https://picsum.photos/id/674/240/180",
  ],
];

const smiles = [
  "https://picsum.photos/id/1027/320/430",
  "https://picsum.photos/id/823/320/430",
  "https://picsum.photos/id/64/320/430",
  "https://picsum.photos/id/331/320/430",
  "https://picsum.photos/id/1012/320/430",
];

function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        setStatus("loading");
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Products could not be loaded.");
        }

        const data = await response.json();
        if (!ignore) {
          setProducts(data);
          setStatus("success");
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.message || "Something went wrong while loading products."
          );
          setStatus("error");
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  return { products, status, error };
}
function PageSkeleton() {
  return (
    <div className="skeleton-page">
      <div className="skeleton-header shimmer"></div>

      <div className="container">
        <div className="skeleton-hero shimmer"></div>

        <div className="skeleton-form">
          <div className="skeleton-input shimmer"></div>
          <div className="skeleton-input shimmer"></div>
          <div className="skeleton-button shimmer"></div>
        </div>

        <div className="skeleton-grid">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton-card shimmer"></div>
          ))}
        </div>
      </div>
    </div>
  );
}
function App() {
  const { products, status, error } = useProducts();
  const [openFaq, setOpenFaq] = useState(-1);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const alignerProducts = useMemo(
    () =>
      products.slice(0, 4).map((product, index) => ({
        ...product,
        name: index === 0 ? "Whistle Aligners" : product.title,
        badge: index % 2 === 0 ? "Doctor approved" : "At-home support",
        price: Math.round(product.price * 82),
      })),
    [products]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Scan booked successfully!");
  };

  if (pageLoading) {
    return <PageSkeleton />;
  }

  return (
    <main className="page">
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      <TopBar />
      <Hero />
      <LeadForm handleSubmit={handleSubmit} />
      <Promo />
      <DreamSection products={alignerProducts} status={status} error={error} />
      <Results />
      <WhyWhistle />
      <Difference />
      <Comparison />
      <Steps />
      <DoctorSection />
      <HappySmilers />
      <Faq openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <Footer />
      <StickyCta />
    </main>
  );
}

function TopBar() {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="/">
          whistle <span>AND SMILE</span>
        </a>
        <a
          className="call-button"
          href="tel:+919999999999"
          aria-label="Call Whistle"
        >
          <div>
            {" "}
            <FaPhoneVolume size={30} color="#fff" />
          </div>
          Phone
        </a>
      </div>
      <div className="offer-strip">
        Starting at Rs 6,999 - Rs 4789 | Apply Offer ends soon
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-copy">
          <h1>Invisible Aligners for a dream smile</h1>
          <p>
            Book a Scan and avail a free <br /> Orthodontist Consult worth{" "}
            <span>Rs1500</span>
          </p>
        </div>
        <img
          src={image1}
          alt="Smiling customer wearing aligners"
          className="hero-person"
        />
      </div>
    </section>
  );
}

function LeadForm({ handleSubmit }) {
  return (
    <section className="lead-area container" aria-label="Book a consultation">
      <h2>Do you have Teeth Gaps or Crooked Teeth?</h2>
      <div className="radio-row">
        <label>
          <input type="radio" name="teeth" required /> Yes
        </label>
        <label>
          <input type="radio" name="teeth" required /> No
        </label>
      </div>
      <form className="lead-form" onSubmit={handleSubmit}>
        <input aria-label="Full name" placeholder="Full Name" />
        <input aria-label="Phone number" placeholder="Phone Number" />
        <button type="submit">Book a Free Scan</button>
      </form>
    </section>
  );
}

function Promo() {
  return (
    <>
      <section className="clinic-banner container">
        <p>
          Book a Free 3D Teeth Scan and Orthodontist Consult in a Clove Dental
          Clinic near you.
        </p>
        <div className="clove-card">
          <strong>
            clove<span>+</span>
          </strong>
          <span>Find Clinic</span>
        </div>
      </section>
      <div className="ticker-wrapper">
        <div className="ticker">
          <span>Our inaugural launch benefit</span>
          <span>Free teeth scan worth Rs1500</span>
          <span>Free orthodontist consultation worth Rs1500</span>

          {/* Duplicate items for seamless loop */}
          <span>Our inaugural launch benefit</span>
          <span>Free teeth scan worth Rs1500</span>
          <span>Free orthodontist consultation worth Rs1500</span>
        </div>
      </div>
    </>
  );
}

function DreamSection({ products, status, error }) {
  return (
    <section className="dream block-blue">
      <div className="section-grid">
        <div className="dream-inner">
          <h2>Dream smiles achieved secretly</h2>
          <p>
            Experience the superior quality of our Whistle Aligners crafted with
            3-layer PU material. With clinics and remote care, every smile has a
            guided plan.
          </p>
          <p>
            The pricing is different for every case. Cases with higher
            complexity require more aligners and additional time and effort from
            our doctors.
          </p>
        </div>
        <div className="product-panel dream-inner">
          {status === "loading" && (
            <div className="loading">Loading aligner plans...</div>
          )}
          {status === "error" && <div className="error">{error}</div>}
          {status === "success" && products[0] && (
            <article className="aligner-card">
              <div>
                <h3>{products[0].name}</h3>
                <span className="mrp">Rs40,000</span>
                <strong>Starting at Rs{products[0].price}</strong>
              </div>
              <img src={products[0].image} alt={products[0].name} />
              <ul>
                <li>Offer valid for a limited time</li>
                <li>Easy financing options</li>
              </ul>
              <a href="#plans">Learn more</a>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className="results container">
      <h2>Results You'll Love</h2>
      <div className="result-grid">
        {beforeAfter.map((pair, index) => (
          <article className="result-card" key={pair[0]}>
            <div className="photo-pair">
              <img src={pair[0]} alt={`Before smile case ${index + 1}`} />
              <img src={pair[1]} alt={`After smile case ${index + 1}`} />
            </div>
            <div className="labels">
              <span>Before</span>
              <span>After</span>
            </div>
            <dl>
              <div>
                <dt>Concern</dt>
                <dd>{index % 2 ? "Crooked Teeth" : "Open Bite"}</dd>
              </div>
              <div>
                <dt>Treatment Duration</dt>
                <dd>{8 + index * 2} months</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhyWhistle() {
  const cards = [
    [
      "Custom-made & Invisible",
      "Custom-fit clear trays are almost invisible and comfortable.",
    ],
    [
      "Predictable results",
      "Advanced 3D planning gives every smile a guided path.",
    ],
    [
      "Partnership with Clove Dental",
      "Clinic-led scans and consults near your home.",
    ],
    [
      "Unlimited Aligner",
      "Unlimited aligners and doctor consults at no extra cost.",
    ],
  ];

  return (
    <section className="why container">
      <h2>Why Whistle?</h2>
      <div className="why-grid">
        {cards.map((card, index) => (
          <article className="why-card" key={card[0]}>
            <img
              src={`https://picsum.photos/id/${240 + index * 12}/360/260`}
              alt=""
            />
            <h3>{card[0]}</h3>
            <p>{card[1]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Difference() {
  return (
    <section className="difference block-blue">
      <div className="difference-card">
        <div>
          <h2>The Whistle Difference</h2>
          <Feature
            icon="W"
            title="More Care"
            text="Doctor-led trays made with 3D printing, laser tech, and Comfort-Fit material."
          />
          <Feature
            icon="M"
            title="Hassle-Free"
            text="Predictable, comfortable & lifestyle-friendly for an easy smile transformation."
          />
          <Feature
            icon="T"
            title="Transparent Pricing"
            text="Everything included - from scans to aligners, doctor consults, and retainers - no hidden costs."
          />
        </div>
        <img
          src="https://picsum.photos/id/1073/520/520"
          alt="Dental aligner production"
        />
      </div>
    </section>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="feature">
      <span aria-hidden="true">{icon}</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

function Comparison() {
  const rows = [
    ["Easy to complete cases", true, false],
    ["Clear-cut Pricing", true, false],
    ["Aligner Coverage", true, false],
    ["Clinical Partnership", true, false],
    ["Movement Between Cities", true, false],
    ["Complimentary Teeth Scaling", true, false],
  ];

  return (
    <section className="comparison">
      <h2>What sets Whistle apart?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>whistle</th>
              <th>Other Brands</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                <td>{row[0]}</td>
                <td className="yes">{row[1] ? "Yes" : "No"}</td>
                <td className="no">{row[2] ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    [
      "Scan",
      "Visit us in person or answer a few smile questions and upload your teeth photos.",
    ],
    [
      "Plan",
      "Our orthodontists design your customized smile enhancement plan using advanced software.",
    ],
    [
      "Fabricate",
      "We manufacture your custom aligners using 3D printing and laser technology.",
    ],
    [
      "Wear",
      "Your Whistle Aligners are sent home with checkpoints to monitor progress across the journey.",
    ],
  ];

  return (
    <section className="steps block-blue">
      <div className="steps-card">
        <div>
          <h2>Get your perfect smile in four simple steps</h2>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div className="step" key={step[0]}>
                <span>{index + 1}</span>
                <div>
                  <h3>{step[0]}</h3>
                  <p>{step[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <img
          src="https://picsum.photos/id/239/430/360"
          alt="Dental scan appointment"
        />
      </div>
    </section>
  );
}

function DoctorSection() {
  return (
    <section className="doctor container block-blue">
      <div>
        <h2>We are Doctor-led, not direct-to-customers</h2>
        <p>
          We don't offer direct-to-customer invisible aligners. We bind you with
          a Dental clinic with an Orthodontist. Aligners are just the beginning;
          we ensure comprehensive treatment in over 400+ clinics nationwide.
        </p>
        <button>Get a Callback</button>
      </div>
      <img
        src="https://picsum.photos/id/342/640/620"
        alt="Orthodontist in a clinic"
      />
    </section>
  );
}

function HappySmilers() {
  return (
    <section className="smilers container">
      <h2>Happy Smilers!</h2>
      <div className="smile-grid">
        {smiles.map((src, index) => (
          <article className="smile-card" key={src}>
            <img src={src} alt={`Happy Whistle customer ${index + 1}`} />
            <span>whistle</span>
            <strong>HAPPY - MONIALS</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function Faq({ openFaq, setOpenFaq }) {
  const questions = [
    [
      "What are Aligners?",
      "Aligners are clear, removable trays designed to gradually move teeth into a planned position.",
    ],
    [
      "How do Aligners work?",
      "A doctor maps your smile digitally, then each tray applies controlled pressure for the next stage.",
    ],
    [
      "Can any dentist do irregular teeth treatment?",
      "For best results, treatment should be planned and monitored by orthodontic professionals.",
    ],
    [
      "Are there any restriction on eating or drinking?",
      "You remove aligners before eating or drinking anything except water, then brush before wearing them again.",
    ],
    [
      "How long does the treatment take?",
      "Duration depends on case complexity, but many smile corrections take 6 to 12 months.",
    ],
  ];

  return (
    <section className="faq container">
      <h2>
        <span>Got Questions?</span> We've got answers
      </h2>
      <div className="faq-list">
        {questions.map((item, index) => (
          <button
            className={`faq-item ${openFaq === index ? "open" : ""}`}
            type="button"
            key={item[0]}
            onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
          >
            <span>{item[0]}</span>
            <strong>{openFaq === index ? "-" : "+"}</strong>
            {openFaq === index && <p>{item[1]}</p>}
          </button>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div>
        <h3>Quick Links</h3>
        <a href="#home">Home</a>
        <a href="#scan">Book a Free Scan</a>
        <a href="#works">How it Works</a>
        <a href="#offer">Range of Aligners</a>
        <a href="#braces">Aligners vs Braces</a>
        <a href="#faq">FAQs</a>
      </div>
      <div>
        <h3>Get in Touch Now!</h3>
        <p>+91 99922 43500</p>
        <p>support@whistle.in</p>
      </div>
      <div>
        <h3>Follow us on</h3>
        <p className="socials">Instagram X</p>
      </div>
      <div>
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms of Service</a>
      </div>
    </footer>
  );
}

function StickyCta() {
  return <aside className="sticky-cta"></aside>;
}

createRoot(document.getElementById("root")).render(<App />);
