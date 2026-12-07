
import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";

import {
  ArrowRight, Menu, X, Code2, BrainCircuit, BarChart3, Cloud,
  GraduationCap, ShieldCheck, Lightbulb, Users, CheckCircle2,
  Mail, Phone, MapPin, ChevronDown, Sparkles,
  Database, LineChart, Bot, Server, GitBranch, LockKeyhole,
  PanelsTopLeft, TestTube2, Workflow
} from "lucide-react";

/* ================= SITE CONFIGURATION ================= */

export const SITE = {
  name: "Muviro Technologies",
  email: "muvirotech@gmail.com",
  phone: import.meta.env.VITE_CONTACT_PHONE?.trim() || "6382907344",
  location: "India"
};

const LIMITS = {
  name: 80,
  email: 254,
  message: 2000
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CONTROL_CHARS =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const INTEREST_OPTIONS = [
  "IT Services",
  "Training",
  "Training: Data Analytics",
  "Training: Data Science with Python",
  "Training: Python & Software Development",
  "Training: SQL & Database Management",
  "Training: Power BI & Business Intelligence",
  "Training: AI & Generative AI",
  "Training: Agentic AI & AI Agents",
  "Training: Machine Learning",
  "Training: Full Stack Web Development",
  "Training: Cloud & DevOps Foundations",
  "Training: AWS Cloud Fundamentals",
  "Training: DevOps & Git",
  "Training: Cybersecurity Fundamentals",
  "Training: Software Testing & Playwright",
  "Training: UI/UX & Front-End Basics",
  "Training: Generative AI App Development",
  "Partnership",
  "Other enquiry"
];

const initialForm = {
  name: "",
  email: "",
  interest: "IT Services",
  message: "",
  website: ""
};

/* ================= ANALYTICS ================= */

// Works after you install the Google Analytics 4 tag
// in index.html with your Measurement ID.

function trackEvent(eventName, parameters = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, parameters);
  }
}

/* ================= SECURITY HELPERS ================= */

const sanitize = (value, max) =>
  DOMPurify.sanitize(value, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: []
  })
    .replace(CONTROL_CHARS, "")
    .trim()
    .slice(0, max);

function validate(values) {
  const errors = {};

  if (values.name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_RE.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!INTEREST_OPTIONS.includes(values.interest)) {
    errors.interest = "Please select a valid interest.";
  }

  if (values.message.length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return errors;
}

/* ================= SEO HELPER ================= */

function updatePageSEO() {
  document.title =
    "Muviro Technologies | IT Services, AI & Tech Training";

  let description = document.querySelector(
    'meta[name="description"]'
  );

  if (!description) {
    description = document.createElement("meta");
    description.name = "description";
    document.head.appendChild(description);
  }

  description.content =
    "Muviro Technologies provides software development, AI automation, Data Analytics, Data Science, Generative AI, cloud solutions and professional technology training.";
}

/* ================= COMPONENTS ================= */

function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  centered = false
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} className="field-error">
      {message}
    </p>
  );
}

/* ================= SERVICES ================= */

const services = [
  {
    icon: Code2,
    title: "Software & Web Development",
    text: "Modern websites, web applications, and tailored software designed around your business needs.",
    tags: ["Web apps", "Custom software"]
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    text: "Practical AI solutions, intelligent workflows, and automation that help teams work smarter.",
    tags: ["AI solutions", "Workflow automation"]
  },
  {
    icon: BarChart3,
    title: "Data Analytics & BI",
    text: "Turn raw data into useful insights with analytics, reporting, and interactive business dashboards.",
    tags: ["Power BI", "Data analytics"]
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    text: "Cloud setup, deployment guidance, and scalable foundations for digital products and teams.",
    tags: ["Cloud setup", "Deployment"]
  }
];

/* ================= COURSES ================= */

const courses = [
  {
    icon: BarChart3,
    title: "Data Analytics",
    level: "Beginner to intermediate",
    text: "Learn Excel, SQL, Python, data cleaning, visualization, Power BI, and portfolio-focused analytics projects."
  },
  {
    icon: LineChart,
    title: "Data Science with Python",
    level: "Foundations to projects",
    text: "Explore Python, Pandas, statistics, exploratory data analysis, model building, and end-to-end data projects."
  },
  {
    icon: BrainCircuit,
    title: "AI & Generative AI",
    level: "Practical learning",
    text: "Understand AI fundamentals, prompt engineering, LLMs, responsible AI, and practical generative AI workflows."
  },
  {
    icon: Bot,
    title: "Agentic AI & AI Agents",
    level: "Applied AI workflows",
    text: "Explore AI agents, tools, multi-step workflows, agent frameworks, and human-in-the-loop patterns."
  },
  {
    icon: Database,
    title: "SQL & Database Management",
    level: "Beginner to advanced foundations",
    text: "Practice queries, joins, subqueries, CTEs, window functions, data modelling, and database fundamentals."
  },
  {
    icon: PanelsTopLeft,
    title: "Power BI & Business Intelligence",
    level: "Dashboard-focused",
    text: "Build interactive dashboards with Power Query, data modelling, DAX measures, KPIs, and report design."
  },
  {
    icon: Code2,
    title: "Python & Software Development",
    level: "Foundations to projects",
    text: "Develop programming fundamentals, functions, object-oriented programming, APIs, debugging, and practical applications."
  },
  {
    icon: Code2,
    title: "Full Stack Web Development",
    level: "Build responsive applications",
    text: "Learn front-end fundamentals, React, back-end concepts, REST APIs, databases, and deployment basics."
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning",
    level: "Model-building foundations",
    text: "Learn regression, classification, clustering, model evaluation, feature preparation, and practical ML projects."
  },
  {
    icon: Workflow,
    title: "Generative AI App Development",
    level: "Build AI-powered apps",
    text: "Explore LLM APIs, embeddings, vector databases, retrieval-augmented generation (RAG), and document assistants."
  },
  {
    icon: Cloud,
    title: "AWS Cloud Fundamentals",
    level: "Cloud foundations",
    text: "Understand core cloud concepts and practise with services such as S3, EC2, IAM, VPC, and cloud deployment basics."
  },
  {
    icon: Server,
    title: "Cloud & DevOps Foundations",
    level: "Career-oriented foundations",
    text: "Learn deployment workflows, CI/CD concepts, containers, monitoring basics, and cloud-native practices."
  },
  {
    icon: GitBranch,
    title: "DevOps & Git",
    level: "Tools and workflows",
    text: "Practise Git, GitHub, collaboration workflows, version control, CI/CD fundamentals, and release concepts."
  },
  {
    icon: LockKeyhole,
    title: "Cybersecurity Fundamentals",
    level: "Security foundations",
    text: "Learn security principles, common threats, safe practices, access control, and introductory defensive concepts."
  },
  {
    icon: TestTube2,
    title: "Software Testing & Playwright",
    level: "Hands-on testing",
    text: "Explore test cases, automation fundamentals, browser testing, Playwright, assertions, and API testing basics."
  },
  {
    icon: PanelsTopLeft,
    title: "UI/UX & Front-End Basics",
    level: "Design to interface",
    text: "Learn layout fundamentals, responsive design, accessibility, component thinking, and user-friendly interfaces."
  }
];

/* ================= PROCESS ================= */

const process = [
  [
    "01",
    "Discover",
    "We learn about your goals, constraints, users, and current challenges."
  ],
  [
    "02",
    "Plan",
    "We shape a practical roadmap, scope, and milestones before execution."
  ],
  [
    "03",
    "Build & Learn",
    "We deliver collaboratively, with clear communication and hands-on learning."
  ],
  [
    "04",
    "Improve",
    "We review outcomes and identify the next opportunities to grow."
  ]
];

/* ================= MAIN APP ================= */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  /* SEO */

  useEffect(() => {
    updatePageSEO();
  }, []);

  /* MOBILE MENU KEYBOARD SUPPORT */

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  /* FORM FIELD UPDATE */

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined
    }));

    if (status === "error") {
      setStatus("idle");
    }
  };

  /* COURSE / SERVICE INTEREST */

  const prefillInterest = (interest) => {
    const validInterest = INTEREST_OPTIONS.includes(interest)
      ? interest
      : "Other enquiry";

    setForm((previous) => ({
      ...previous,
      interest: validInterest
    }));

    trackEvent("select_interest", {
      interest: validInterest
    });
  };

  /* CONTACT FORM SUBMISSION */

  async function handleSubmit(event) {
    event.preventDefault();

    if (status === "sending") return;

    // Honeypot spam detection.
    // Do not show a success message to automated submissions.
    if (form.website) {
      return;
    }

    const values = {
      name: sanitize(form.name, LIMITS.name).replace(/\s+/g, " "),
      email: sanitize(form.email, LIMITS.email).toLowerCase(),
      interest: form.interest,
      message: sanitize(form.message, LIMITS.message)
    };

    const validationErrors = validate(values);

    setErrors(validationErrors);

    const firstInvalid = Object.keys(validationErrors)[0];

    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "enquiry",
          website: form.website,
          ...values
        })
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      {/* TOP BAR */}

      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <Sparkles size={14} aria-hidden="true" />
            Technology that moves your ideas forward
          </span>

          <a href="#contact">
            Let's talk <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* HEADER */}

      <header className="header">
        <div className="container nav-wrap">

          <a
            className="brand"
            href="#home"
            aria-label={`${SITE.name} home`}
            onClick={closeMenu}
          >
            <img
              className="brand-mark"
              src="/logo.png"
              alt=""
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            className="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav
            id="site-nav"
            className={menuOpen ? "nav-links open" : "nav-links"}
            aria-label="Main navigation"
          >
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#training" onClick={closeMenu}>Training</a>
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#approach" onClick={closeMenu}>Our approach</a>

            <a
              className="nav-cta"
              href="#contact"
              onClick={closeMenu}
            >
              Get in touch <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">

        {/* HERO */}

        <section
          className="hero"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-grid" aria-hidden="true"></div>

          <div className="container hero-layout">

            <div className="hero-copy">

              <p className="pill">
                <span className="pill-dot"></span>
                IT services · Career-focused tech training
              </p>

              <h1 id="hero-title">
                Build what's next.<br />
                <span>Grow with technology.</span>
              </h1>

              <p className="hero-lead">
                {SITE.name} helps businesses build better websites,
                software, data dashboards, and AI-powered workflows,
                and helps people build the skills to create them.
              </p>

              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href="#services"
                >
                  Explore our services <ArrowRight size={17} />
                </a>

                <a
                  className="btn btn-secondary"
                  href="#training"
                >
                  <GraduationCap size={18} />
                  Explore training
                </a>
              </div>

              <div className="hero-proof">
                <div className="proof-icon">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <strong>Built around your goals</strong>
                  <span>Practical solutions. Clear communication.</span>
                </div>
              </div>

            </div>

            <div
              className="hero-visual"
              role="img"
              aria-label="AI automation, data insights and digital products connected by Muviro Technologies"
            >
              <div className="visual-glow"></div>
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>

              <div className="visual-core">
                <span className="core-symbol">M</span>
                <span className="core-label">IDEAS → IMPACT</span>
              </div>

              <div className="float-card float-card-ai">
                <span className="float-icon violet">
                  <BrainCircuit size={20} />
                </span>
                <span>
                  <b>AI & Automation</b>
                  <small>Smarter workflows</small>
                </span>
                <span className="status-dot"></span>
              </div>

              <div className="float-card float-card-data">
                <span className="float-icon blue">
                  <BarChart3 size={20} />
                </span>
                <span>
                  <b>Data & Insights</b>
                  <small>Decisions with clarity</small>
                </span>
              </div>

              <div className="float-card float-card-code">
                <span className="float-icon green">
                  <Code2 size={20} />
                </span>
                <span>
                  <b>Digital Products</b>
                  <small>Made for your needs</small>
                </span>
              </div>

              <div className="visual-caption">
                <span></span>
                Connecting people, data & technology
              </div>

            </div>
          </div>

          <div className="container hero-bottom">
            <span>What we do</span>
            <div className="hero-bottom-line"></div>
            <p>
              Technology services <b>·</b>
              Professional training <b>·</b>
              Digital transformation
            </p>
          </div>
        </section>

        {/* SERVICES */}

        <section
          className="services section"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="container">

            <SectionHeading
              id="services-title"
              eyebrow="Our services"
              title="Technology built around your business"
              text="From the first idea to the next stage of growth, we bring practical thinking and modern technology together."
            />

            <div className="service-grid">

              {services.map(({ icon: Icon, title, text, tags }, i) => (
                <article className="service-card" key={title}>

                  <div className={`service-icon service-icon-${i}`}>
                    <Icon size={23} />
                  </div>

                  <h3>{title}</h3>
                  <p>{text}</p>

                  <ul className="tag-row" aria-label="Related topics">
                    {tags.map((tag) => (
                      <li key={tag}>
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="card-link"
                    onClick={() => {
                      prefillInterest("IT Services");
                      trackEvent("select_service", {
                        service_name: title
                      });
                    }}
                  >
                    Discuss your project <ArrowRight size={16} />
                  </a>

                </article>
              ))}

            </div>

            <div className="service-note">
              <Lightbulb size={20} />
              <p>
                <strong>Not sure where to start?</strong>
                Tell us what you're trying to achieve.
                We'll help you explore a sensible next step.
              </p>
              <a href="#contact">
                Talk to our team <ArrowRight size={15} />
              </a>
            </div>

          </div>
        </section>

        {/* TRAINING */}

        <section
          className="training section"
          id="training"
          aria-labelledby="training-title"
        >
          <div className="container training-layout">

            <div className="training-intro">

              <span className="eyebrow">Muviro Learning</span>

              <h2 id="training-title">
                Learn skills.<br />
                <span>Build confidence.</span>
              </h2>

              <p>
                Explore practical courses across data, software development,
                cloud, and AI. Choose a learning path, practise with
                industry-relevant tools, and build projects that demonstrate
                your skills.
              </p>

              <ul className="check-list">
                <li>
                  <CheckCircle2 size={18} />
                  Hands-on, project-based learning
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  Clear learning paths for beginners
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  Practice with relevant tools and workflows
                </li>
              </ul>

              <a
                className="btn btn-primary"
                href="#contact"
                onClick={() => prefillInterest("Training")}
              >
                Ask about training <ArrowRight size={17} />
              </a>

            </div>

            <div className="course-grid">

              {courses.map(({ icon: Icon, title, level, text }, index) => (
                <article className="course-card" key={title}>

                  <div className={`course-icon course-icon-${index}`}>
                    <Icon size={22} />
                  </div>

                  <span className="course-level">{level}</span>

                  <h3>{title}</h3>
                  <p>{text}</p>

                  <a
                    href="#contact"
                    onClick={() => {
                      prefillInterest(`Training: ${title}`);

                      trackEvent("select_course", {
                        course_name: title
                      });
                    }}
                  >
                    Enquire about course <ArrowRight size={15} />
                  </a>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section
          className="about section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="container about-layout">

            <div className="about-visual" aria-hidden="true">
              <div className="about-panel">

                <div className="panel-top">
                  <span className="panel-dot"></span>
                  <span className="panel-dot"></span>
                  <span className="panel-dot"></span>
                  <span className="panel-title">muviro / possibilities</span>
                </div>

                <div className="panel-content">
                  <p className="panel-kicker">The big picture</p>

                  <p className="panel-headline">
                    Good technology<br />
                    starts with <em>people.</em>
                  </p>

                  <div className="panel-lines">
                    <i></i><i></i><i></i>
                  </div>

                  <div className="panel-nodes">
                    <span><Code2 size={17} /></span>
                    <b></b>
                    <span><BrainCircuit size={17} /></span>
                    <b></b>
                    <span><GraduationCap size={17} /></span>
                  </div>
                </div>

              </div>

              <div className="about-badge">
                <Users size={19} />
                <span>
                  <b>People-first</b>
                  <small>Always learning</small>
                </span>
              </div>
            </div>

            <div className="about-copy">

              <SectionHeading
                id="about-title"
                eyebrow="About Muviro"
                title="A partner for building and learning"
                text="Muviro Technologies brings IT services and practical tech training together from India. Our focus is simple: understand the real need, choose the right tools, and make progress you can see."
              />

              <ol className="value-list">

                <li>
                  <span className="value-number">01</span>
                  <div>
                    <h3>Purpose before technology</h3>
                    <p>
                      We start with the challenge and the outcome,
                      not the latest buzzword.
                    </p>
                  </div>
                </li>

                <li>
                  <span className="value-number">02</span>
                  <div>
                    <h3>Practical by design</h3>
                    <p>
                      We value useful solutions, hands-on learning,
                      and knowledge that transfers to real work.
                    </p>
                  </div>
                </li>

                <li>
                  <span className="value-number">03</span>
                  <div>
                    <h3>Progress through partnership</h3>
                    <p>
                      Clear conversations and collaborative
                      problem-solving guide every engagement.
                    </p>
                  </div>
                </li>

              </ol>
            </div>

          </div>
        </section>

        {/* APPROACH */}

        <section
          className="approach section"
          id="approach"
          aria-labelledby="approach-title"
        >
          <div className="container">

            <SectionHeading
              id="approach-title"
              eyebrow="How we work"
              title="A clear path from idea to outcome"
              text="A straightforward process keeps the work focused, collaborative, and moving forward."
              centered
            />

            <ol className="process-grid">
              {process.map(([number, title, text]) => (
                <li className="process-card" key={number}>
                  <span className="process-number">Step {number}</span>
                  <div className="process-rule"></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>

          </div>
        </section>

        {/* CONTACT */}

        <section
          className="contact section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="container contact-layout">

            <div className="contact-copy">

              <span className="eyebrow">Let's connect</span>

              <h2 id="contact-title">
                Have an idea?<br />
                <span>Let's talk.</span>
              </h2>

              <p>
                Tell us about your project, training goals, or the challenge
                you're working through. We'll help you figure out the next step.
              </p>

              <div className="contact-detail">
                <span><Mail size={19} /></span>
                <div>
                  <small>Email</small>
                  <a href={`mailto:${SITE.email}`}>
                    <b>{SITE.email}</b>
                  </a>
                </div>
              </div>

              {SITE.phone && (
                <div className="contact-detail">
                  <span><Phone size={19} /></span>
                  <div>
                    <small>Phone</small>
                    <a href={`tel:${SITE.phone.replace(/[\s().-]/g, "")}`}>
                      <b>{SITE.phone}</b>
                    </a>
                  </div>
                </div>
              )}

              <div className="contact-detail">
                <span><MapPin size={19} /></span>
                <div>
                  <small>Location</small>
                  <b>{SITE.location}</b>
                </div>
              </div>

            </div>

            <div className="contact-form-wrap">

              {status === "success" ? (

                <div className="success-state" role="status">

                  <div className="success-icon">
                    <CheckCircle2 size={30} />
                  </div>

                  <h3>Thanks for reaching out!</h3>

                  <p>
                    We received your enquiry and will reply to the email address you provided.
                  </p>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setStatus("idle");
                      setForm(initialForm);
                      setErrors({});
                    }}
                  >
                    Send another enquiry
                  </button>

                </div>

              ) : (

                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                >

                  <h3>Start a conversation</h3>
                  <p>Fields marked with * are required.</p>

                  {status === "error" && (
                    <p className="form-alert" role="alert">
                      We couldn’t submit your enquiry. Please try again or{' '}
                      <a href={`mailto:${SITE.email}`}>email us directly</a>.
                    </p>
                  )}

                  {/* Hidden honeypot */}

                  <div
                    style={{
                      position: "absolute",
                      left: "-10000px",
                      width: "1px",
                      height: "1px",
                      overflow: "hidden"
                    }}
                    aria-hidden="true"
                  >
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={updateField}
                    />
                  </div>

                  <fieldset className="enquiry-fields" disabled={sending}>
                    <label htmlFor="name">Your name *</label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={updateField}
                      placeholder="Enter your name"
                      maxLength={LIMITS.name}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "name-error" : undefined
                      }
                    />

                    <FieldError
                      id="name-error"
                      message={errors.name}
                    />

                    <label htmlFor="email">
                      Work or personal email *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={updateField}
                      placeholder="you@example.com"
                      maxLength={LIMITS.email}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                    />

                    <FieldError
                      id="email-error"
                      message={errors.email}
                    />

                    <label htmlFor="interest">
                      I'm interested in *
                    </label>

                    <div className="select-wrap">

                      <select
                        id="interest"
                        name="interest"
                        value={form.interest}
                        onChange={updateField}
                        required
                        aria-invalid={Boolean(errors.interest)}
                        aria-describedby={
                          errors.interest ? "interest-error" : undefined
                        }
                      >
                        {INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>

                      <ChevronDown size={17} />
                    </div>

                    <FieldError
                      id="interest-error"
                      message={errors.interest}
                    />

                    <label htmlFor="message">
                      How can we help? *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={updateField}
                      placeholder="Tell us a little about your goals..."
                      rows={4}
                      maxLength={LIMITS.message}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                    />

                    <FieldError
                      id="message-error"
                      message={errors.message}
                    />

                  </fieldset>

                  <button
                    className="btn btn-primary submit-btn"
                    type="submit"
                    disabled={sending}
                  >
                    {sending ? "Sending…" : "Send enquiry"} <ArrowRight size={17} />
                  </button>

                  <small className="form-disclaimer">
                    We’ll use the information you provide to respond to your enquiry.
                  </small>

                </form>

              )}

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <div className="container footer-main">

          <div className="footer-brand-block">

            <a
              className="brand footer-brand"
              href="#home"
              aria-label={`${SITE.name} home`}
            >
              <img
                className="brand-mark"
                src="/logo.png"
                alt=""
                aria-hidden="true"
              />
            </a>

            <p>
              IT services and practical tech training to help businesses
              move forward and people grow their skills.
            </p>

          </div>

          <nav className="footer-col" aria-label="Footer explore">
            <h2 className="footer-heading">Explore</h2>
            <a href="#services">IT services</a>
            <a href="#training">Training programs</a>
            <a href="#about">About Muviro</a>
            <a href="#approach">Our approach</a>
          </nav>

          <nav className="footer-col" aria-label="Footer capabilities">
            <h2 className="footer-heading">Capabilities</h2>
            <a href="#services">Software development</a>
            <a href="#services">AI & automation</a>
            <a href="#services">Data analytics</a>
            <a href="#services">Cloud solutions</a>
          </nav>

          <nav className="footer-col" aria-label="Footer get started">
            <h2 className="footer-heading">Get started</h2>
            <a href="#contact">Contact us</a>

            <a
              href="#contact"
              onClick={() => prefillInterest("Training")}
            >
              Training enquiry
            </a>

            <a
              href="#contact"
              onClick={() => prefillInterest("IT Services")}
            >
              Project enquiry
            </a>
          </nav>

        </div>

        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </span>

          <a href="#home">Back to top ↑</a>
        </div>

      </footer>
    </>
  );
}
