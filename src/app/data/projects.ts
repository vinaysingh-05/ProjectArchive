export type CanonicalCategory =
  | "Machine Learning"
  | "Deep Learning"
  | "Applied AI"
  | "Automation"
  | "Web & Mobile";

export type ProjectStatus = "Completed" | "In Progress";

export type ArchiveCategory =
  | "All Projects"
  | "Deep Learning"
  | "Machine Learning"
  | "Applied AI"
  | "Generative AI"
  | "Agentic AI"
  | "CV"
  | "NLP"
  | "Automation"
  | "Web & Mobile"
  | "Experiments";

export interface FeaturedDetails {
  problem: string;
  approach: string;
  outcome: string;
}

export interface Project {
  id: string;
  title: string;
  category: CanonicalCategory;
  type: string;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  /** Extra Quick Links categories (e.g. "CV", "NLP", "Generative AI", "Agentic AI", "Experiments") */
  archiveCategories?: ArchiveCategory[];
  /** Extra subcategory pills matched when filtering (e.g. "ML Experiment", "DL Experiment", "LLM", "AI Agents") */
  subcategories?: string[];
  /** Specialization matched under ML Experiment / DL Experiment (defaults to `type`) */
  subsubcategory?: string;
  projectUrl: string;
  githubUrl?: string;
  demoUrl?: string;
  thumbnail: string;
  featured: boolean;
  /** Optional: force-include an existing project in "The latest." shelf (newly added projects are included automatically) */
  latest?: boolean;
  featuredDetails?: FeaturedDetails;
  order: number;
}

export const CANONICAL_CATEGORIES: CanonicalCategory[] = [
  "Deep Learning",
  "Machine Learning",
  "Applied AI",
  "Automation",
  "Web & Mobile",
];

/*
 * ─────────────────────────────────────────────────────────────
 * HOW TO ADD A NEW PROJECT:
 * Copy this template and paste a new object into RAW_PROJECTS below.
 * `category` + `type` automatically place it into Quick Links & Subcategories.
 * Add `archiveCategories` / `subcategories` only if it also belongs in
 * CV, NLP, Generative AI, Agentic AI, or Experiments.
 * ─────────────────────────────────────────────────────────────
 * {
 *   id: "my-new-project",
 *   title: "My New Project",
 *   category: "Deep Learning", // "Deep Learning" | "Machine Learning" | "Applied AI" | "Automation" | "Web & Mobile"
 *   type: "CNN",               // e.g. "ANN", "CNN", "RNN", "LSTM", "Regression", "Classification", "Clustering", "AI Agent", "LLM App", "Web App"
 *   status: "Completed",       // "Completed" | "In Progress"
 *   description: "Short 1-2 sentence summary of what it does and how it is built.",
 *   technologies: ["Python", "TensorFlow", "Streamlit"],
 *   archiveCategories: ["CV"], // optional extra tabs: "CV" | "NLP" | "Generative AI" | "Agentic AI" | "Experiments"
 *   subcategories: ["Image Classification"], // optional extra sub-filters
 *   githubUrl: "https://github.com/vinaysingh-05/...",
 *   demoUrl: "https://...",    // omit if there is no separate live demo
 *   thumbnail: "/your-image.png",
 *   featured: false,
 * },
 */

const RAW_PROJECTS: Array<Omit<Project, "projectUrl" | "order">> = [
  // ── Selected Work (Featured) ───────────────────────────────
  {
    id: "pawvision-ai",
    title: "PawVision AI",
    category: "Deep Learning",
    type: "CNN",
    status: "Completed",
    description:
      "Binary image classification web app built with a Convolutional Neural Network in TensorFlow and Keras to distinguish cats and dogs at 256×256 input resolution.",
    technologies: ["Python", "TensorFlow", "Keras", "Streamlit"],
    archiveCategories: ["CV"],
    subcategories: ["Image Classification"],
    githubUrl: "https://github.com/vinaysingh-05/PawVision-AI-CNN",
    demoUrl: "https://pawvision-ai-cnn-oh6neooq3oc3hkxxqxgxsk.streamlit.app/",
    thumbnail: "/pawvision.png",
    featured: false,
    featuredDetails: {
      problem:
        "Demonstrate end-to-end convolutional image classification from model training to an accessible browser interface.",
      approach:
        "Trained a CNN classifier on 256×256 RGB animal images using TensorFlow and Keras, paired with a Streamlit upload and inference UI.",
      outcome:
        "Deployed an interactive web app supporting drag-and-drop JPG, JPEG, and PNG image inference.",
    },
  },
  {
    id: "imagenet-vision",
    title: "ImageNet Vision",
    category: "Deep Learning",
    type: "CNN",
    status: "Completed",
    description:
      "1,000-class object and scene classification app powered by a 50-layer ResNet-50 convolutional neural network, Keras 3, and Streamlit.",
    technologies: ["Python", "Keras", "ResNet-50", "ImageNet", "Streamlit"],
    archiveCategories: ["CV"],
    subcategories: ["Image Classification"],
    githubUrl: "https://github.com/vinaysingh-05/ImageNet-Vision",
    demoUrl: "https://imagenet-vision-bouusaweeupm3yfavnkcxv.streamlit.app/",
    thumbnail: "/imagenet home page.png",
    featured: true,
    featuredDetails: {
      problem:
        "Make large-scale 1,000-category visual recognition testable on everyday object and scene photos without local setup.",
      approach:
        "Integrated pretrained ResNet-50 weights via Keras 3 with preprocessing pipelines and architecture documentation in Streamlit.",
      outcome:
        "Live interactive classifier supporting PNG, JPG, and WEBP uploads across 1,000 ImageNet classes.",
    },
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "End-to-end residential valuation app using CatBoost, ensemble regression, and hyperparameter tuning packaged into a serialized inference pipeline.",
    technologies: ["Python", "CatBoost", "scikit-learn", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/House-price-prediction-App/tree/main",
    demoUrl: "https://house-price-prediction-app-hix54k2x6btekcoq7mdvep.streamlit.app/",
    thumbnail: "/house-price.png",
    featured: false,
    featuredDetails: {
      problem:
        "Estimate property market prices consistently from structural, quality, and geographic attributes.",
      approach:
        "Evaluated multiple regression models and tuned a CatBoost ensemble saved as a reusable preprocessing and prediction pipeline.",
      outcome:
        "Interactive Streamlit estimator accepting living area, lot size, grade, condition, year built, and coordinates.",
    },
  },
  {
    id: "deep-sentinel",
    title: "Deep Sentinel",
    category: "Machine Learning",
    type: "NLP",
    status: "Completed",
    description:
      "NLP forensic tool built with scikit-learn and Streamlit to flag synthetic AI-generated academic papers using sentence-level heatmaps and n-gram attribution.",
    technologies: ["Python", "scikit-learn", "NLP", "Streamlit"],
    archiveCategories: ["NLP"],
    subcategories: ["Classification", "Text Classification"],
    githubUrl: "https://github.com/vinaysingh-05/Deep-Sentinel-AI-Paper-Detector",
    demoUrl: "https://deep-sentinel-ai-paper-detector-ptvlbvvzqneebvnvatekbk.streamlit.app/",
    thumbnail: "/ai paper.jpg",
    featured: false,
    featuredDetails: {
      problem:
        "Provide interpretable signals when inspecting preprints and research drafts for synthetic AI-generated text.",
      approach:
        "Combined scikit-learn text classification with n-gram feature attribution and sentence-level inspection heatmaps.",
      outcome:
        "Deployed a browser-based NLP inspection interface highlighting influential phrases and sentence scores.",
    },
  },

  // ── Full Archive ───────────────────────────────────────────
  {
    id: "polyglot-proxy-agent",
    title: "Polyglot Proxy Agent",
    category: "Applied AI",
    type: "LLM App",
    status: "Completed",
    description:
      "AI routing middleware that evaluates incoming prompts, applies safety guardrails, and dispatches requests to suitable LLM backends.",
    technologies: ["TypeScript", "FastAPI", "AWS Bedrock", "Supabase", "AWS"],
    archiveCategories: ["Web & Mobile", "Generative AI", "Agentic AI"],
    subcategories: ["Web App", "AI Agent", "LLM", "AI Applications", "AI Agents", "Tool Calling"],
    githubUrl: "https://github.com/vinaysingh-05/POLYGLOT-PROXY-WEBSITE",
    demoUrl: "https://polyglot-proxy-website.vercel.app/",
    thumbnail: "/landing page.png",
    featured: true,
  },
  {
    id: "climate-guardian-ai",
    title: "Climate Guardian AI",
    category: "Applied AI",
    type: "LLM App",
    status: "Completed",
    description:
      "Location-aware climate risk assessment app combining Gemini API analysis with Google Maps and weather data for flood, heat, and air quality insights.",
    technologies: ["TypeScript", "Gemini API", "Google Maps API", "Weather API"],
    archiveCategories: ["Web & Mobile", "Generative AI"],
    subcategories: ["Web App", "LLM", "Multimodal", "AI Applications"],
    githubUrl: "https://github.com/vinaysingh-05/Climate-Guardian-AI",
    demoUrl: "https://climate-guardian-ai.vercel.app/",
    thumbnail: "/Weater.png",
    featured: false,
  },
  {
    id: "friendly-wellness",
    title: "Friendly",
    category: "Applied AI",
    type: "NLP",
    status: "Completed",
    description:
      "Privacy-focused student mental wellness companion combining a Next.js interface with Python, NLTK, and spaCy text analysis for stress tracking and supportive chat.",
    technologies: ["Next.js", "TypeScript", "Python", "NLTK", "spaCy"],
    archiveCategories: ["NLP"],
    subcategories: ["Sentiment Analysis"],
    githubUrl: "https://github.com/vinaysingh-05/Friendly-mental-health",
    demoUrl: "https://friendly-app-seven.vercel.app/",
    thumbnail: "/friendly.png",
    featured: false,
  },
  {
    id: "interview-ai",
    title: "InterviewAI",
    category: "Applied AI",
    type: "LLM App",
    status: "Completed",
    description:
      "Interview preparation platform generating role- and company-specific practice questions, model answers, and structured feedback with Next.js and Gemini API.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Gemini API"],
    archiveCategories: ["Web & Mobile", "Generative AI"],
    subcategories: ["Web App", "LLM", "AI Applications"],
    githubUrl: "https://github.com/vinaysingh-05/InterviewAI",
    demoUrl: "https://ai-interview-question-generator-chi.vercel.app/",
    thumbnail: "/interviewAI.png",
    featured: true,
  },
  {
    id: "ai-startup-studio",
    title: "AI Startup Studio",
    category: "Applied AI",
    type: "LLM App",
    status: "Completed",
    description:
      "Structured ideation tool that drafts market research notes, pitch outlines, MVP roadmaps, and suggested tech stacks using the Gemini API.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Gemini API"],
    archiveCategories: ["Web & Mobile", "Generative AI"],
    subcategories: ["Web App", "LLM", "AI Applications"],
    githubUrl: "https://github.com/vinaysingh-05/AI-Startup-Studio",
    demoUrl: "https://ai-startup-studio-five.vercel.app/",
    thumbnail: "/AI Startup Studio.png",
    featured: true,
  },
  {
    id: "my-mvp-agent",
    title: "My MVP Agent",
    category: "Applied AI",
    type: "AI Agent",
    status: "Completed",
    description:
      "Conversational AI assistant built with Python, Streamlit, and the Grok API for prompt-driven Q&A and prototyping.",
    technologies: ["Python", "Streamlit", "Grok API"],
    archiveCategories: ["Generative AI", "Agentic AI"],
    subcategories: ["LLM", "AI Applications", "AI Agents"],
    githubUrl: "https://github.com/vinaysingh-05/My-MVP-Agent",
    demoUrl: "https://my-mvp-agent-ev6kku4xmurqir7dpdde6a.streamlit.app/",
    thumbnail: "/mvp-agent.png",
    featured: false,
  },
  {
    id: "fantasy-character-generator",
    title: "Fantasy Character Generator",
    category: "Applied AI",
    type: "LLM App",
    status: "Completed",
    description:
      "Interactive character builder generating structured traits and backstories with Next.js, Tailwind CSS, and the Gemini API.",
    technologies: ["Next.js", "Tailwind CSS", "Gemini API", "Google AI Studio"],
    archiveCategories: ["Generative AI"],
    subcategories: ["LLM", "AI Applications"],
    githubUrl: "https://github.com/vinaysingh-05/fantasy-character-generator",
    demoUrl: "https://fantasy-character-generator-omega.vercel.app/",
    thumbnail: "/sticker.png",
    featured: false,
  },
  {
    id: "ai-dental-chatbot-automation",
    title: "AI Dental Chatbot Automation",
    category: "Applied AI",
    type: "Agent Workflow",
    status: "Completed",
    description:
      "Automated patient inquiry and lead capture workflow connecting a clinic chatbot with n8n orchestration and the Gemini API.",
    technologies: ["n8n", "Gemini API"],
    archiveCategories: ["Generative AI", "Agentic AI"],
    subcategories: ["AI Applications", "Agent Workflows"],
    githubUrl: "https://github.com/vinaysingh-05/Chatbot-Automation-Dental-website",
    thumbnail: "/chatbot.png",
    featured: false,
  },
  {
    id: "fintech-ai",
    title: "FinTech AI",
    category: "Deep Learning",
    type: "ANN",
    status: "Completed",
    description:
      "Credit card customer churn prediction web app built with an Artificial Neural Network in TensorFlow, Keras, and Streamlit.",
    technologies: ["Python", "TensorFlow", "Keras", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/FINTECH-AI.git",
    demoUrl: "https://fintech-ai-4fwttw7tdvcdr2xecyj85h.streamlit.app/",
    thumbnail: "/Fintech-ai.png",
    featured: false,
  },
  {
    id: "airbnb-price-prediction",
    title: "Airbnb Price Prediction",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "Regression app estimating listing prices from location, room type, and property amenities using scikit-learn and Streamlit.",
    technologies: ["Python", "scikit-learn", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/ai_powered_airbnb_price_prediction",
    demoUrl: "https://air-bnb-price-prediction099223.streamlit.app/#contact",
    thumbnail: "/House.png",
    featured: false,
  },
  {
    id: "car-price-prediction",
    title: "Car Price Prediction",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "Used vehicle valuation app powered by scikit-learn regression models and an interactive Streamlit interface.",
    technologies: ["Python", "scikit-learn", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/car_price_prediction",
    demoUrl: "https://carpriceprediction-k59ot8irhdohvjoe5vcqdk.streamlit.app/",
    thumbnail: "/Car.png",
    featured: false,
  },
  {
    id: "logistic-regression-visualizer",
    title: "Logistic Regression Visualizer",
    category: "Machine Learning",
    type: "Classification",
    status: "Completed",
    description:
      "Interactive Streamlit app for exploring logistic regression solvers, regularization penalties, and C-value tuning visually.",
    technologies: ["Python", "scikit-learn", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/logistic-regression-visualizer",
    demoUrl: "https://logistic-regression-visualizer-nwynnwur9rgu2detcgjq3p.streamlit.app/",
    thumbnail: "/logistic regression.png",
    featured: false,
  },
  {
    id: "smart-laptop-price-predictor",
    title: "Smart Laptop Price Predictor",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "Laptop price estimator built with a weighted voting regressor ensemble, CatBoost, scikit-learn, and Streamlit.",
    technologies: ["Python", "scikit-learn", "CatBoost", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/Laptop-Price-Predictor/tree/main",
    demoUrl: "https://laptop-price-predictor-dst6tjac22suzmvtyk94ka.streamlit.app/",
    thumbnail: "/laptop.png",
    featured: false,
  },
  {
    id: "offercraft-ai",
    title: "OfferCraft AI",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "Compensation benchmarking and salary estimation app built with a Random Forest regressor and Streamlit.",
    technologies: ["Python", "Random Forest", "Streamlit", "JavaScript"],
    githubUrl: "https://github.com/vinaysingh-05/AI-Interview-Salary-Negotiation-Prediction",
    demoUrl: "https://ai-interview-salary-negotiation-prediction-bkl6fg2mjezzh2qvcfy.streamlit.app/",
    thumbnail: "/ai salary.png",
    featured: false,
  },
  {
    id: "ipl-win-probability-predictor",
    title: "IPL Win Probability Predictor",
    category: "Machine Learning",
    type: "Classification",
    status: "Completed",
    description:
      "Match win probability predictor built with an Extra Trees Classifier, Optuna hyperparameter tuning, and Streamlit.",
    technologies: ["Python", "scikit-learn", "Optuna", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/ipl-win-probability-predictor",
    demoUrl: "https://ipl-win-probability-predictor-3baagkdne8cxzykel2qbyj.streamlit.app/",
    thumbnail: "/ipl.png",
    featured: false,
  },
  {
    id: "loanlens",
    title: "LoanLens",
    category: "Machine Learning",
    type: "Classification",
    status: "Completed",
    description:
      "Loan approval classification app combining a Voting Classifier ensemble tuned with Optuna and a Streamlit interface.",
    technologies: ["Python", "scikit-learn", "Optuna", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/AI-Loan-Approval-Prediction-LoanLens",
    demoUrl: "https://ai-loan-approval-prediction-loanlens-9wvyhgazcqkywws5iu2sah.streamlit.app/",
    thumbnail: "/home page.png",
    featured: false,
  },
  {
    id: "ai-workplace-productivity",
    title: "AI Workplace Productivity Analysis",
    category: "Machine Learning",
    type: "Classification",
    status: "Completed",
    description:
      "Workplace behavior and stress classification model trained on Kaggle datasets with scikit-learn and deployed via Streamlit.",
    technologies: ["Python", "scikit-learn", "Streamlit", "Kaggle"],
    githubUrl: "https://github.com/vinaysingh-05/ai-workplace-productivity-analysis",
    demoUrl: "https://ai-workplace-appuctivity-analysis-93hbuvhxz5xdah2zhznzvi.streamlit.app/",
    thumbnail: "/wellness.png",
    featured: false,
  },
  {
    id: "ai-startup-valuation-predictor",
    title: "AI Startup Valuation Predictor",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "Tabular regression app estimating startup valuations from financial and operational inputs with scikit-learn and Streamlit.",
    technologies: ["Python", "scikit-learn", "Streamlit"],
    githubUrl: "https://github.com/vinaysingh-05/AI-Startup-Valuation-Prediction?tab=readme-ov-file",
    demoUrl: "https://ai-startup-valuation-prediction-nappzj9hdfumdfzn73ou8w.streamlit.app/",
    thumbnail: "/stratup-ml.png",
    featured: false,
  },
  {
    id: "ai-resume-screening-automation",
    title: "AI Resume Screening Automation",
    category: "Automation",
    type: "Workflow Automation",
    status: "Completed",
    description:
      "Automated resume intake pipeline connecting Google Forms, Drive, Sheets, Gmail, Relay.app, and OpenAI to generate ATS scores and skill-gap feedback.",
    technologies: ["OpenAI", "Relay.app", "Google Forms", "Google Sheets", "Gmail"],
    archiveCategories: ["Generative AI", "Agentic AI"],
    subcategories: ["AI Applications", "Agent Workflows"],
    githubUrl: "https://github.com/vinaysingh-05/AI-Resume-Screening-Automation",
    demoUrl: "https://forms.gle/1u6kzRDWs2HBy2EM9",
    thumbnail: "/automation.png",
    featured: false,
  },
  {
    id: "smiledental",
    title: "SmileDental",
    category: "Automation",
    type: "Workflow Automation",
    status: "Completed",
    description:
      "Dental appointment booking web app integrated with n8n automation, OpenAI, Google Sheets, and email notifications for clinic lead handling.",
    technologies: ["OpenAI", "n8n", "Google Sheets", "Gmail"],
    archiveCategories: ["Generative AI"],
    subcategories: ["AI Applications"],
    githubUrl: "https://github.com/vinaysingh-05/Dental-Clinic-Appointment-Generation",
    demoUrl: "https://dental-clinic-appointment-generatio.vercel.app/#home",
    thumbnail: "/dental.png",
    featured: false,
  },
  {
    id: "ai-dental-appointment-automation",
    title: "AI Dental Appointment Automation",
    category: "Automation",
    type: "Workflow Automation",
    status: "Completed",
    description:
      "End-to-end dental inquiry workflow automating lead validation, appointment logging, confirmation emails, and FAQ responses via n8n and OpenAI.",
    technologies: ["n8n", "OpenAI", "Google Sheets", "Gmail"],
    archiveCategories: ["Generative AI", "Agentic AI"],
    subcategories: ["AI Applications", "Agent Workflows"],
    githubUrl: "https://github.com/vinaysingh-05/Dental-Appointment-Automation",
    thumbnail: "/Dental-automation-UI.png",
    featured: false,
  },
  {
    id: "postify-app",
    title: "Postify App",
    category: "Web & Mobile",
    type: "Mobile App",
    status: "Completed",
    description:
      "Positivity-focused mobile social app designed without comment sections or follower counts, built with React Native, Expo, and Firebase.",
    technologies: ["React Native", "Expo", "Firebase", "Android"],
    githubUrl: "https://github.com/vinaysingh-05/Postify_App",
    demoUrl: "https://vinaysingh-05.github.io/Postify-App-Website/",
    thumbnail: "/Postify.png",
    featured: false,
  },
  {
    id: "postify-website",
    title: "Postify Website",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Companion web application and showcase for Postify built with React, Next.js, TypeScript, and Tailwind CSS.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/vinaysingh-05/Postify-App-Website",
    demoUrl: "https://vinaysingh-05.github.io/Postify-App-Website/",
    thumbnail: "/postify website.png",
    featured: false,
  },
  {
    id: "human-atlas",
    title: "Human Atlas",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Interactive educational web experience for exploring human anatomy and physiological systems.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/vinaysingh-05/human-atlas",
    demoUrl: "https://human-atlas-six.vercel.app/",
    thumbnail: "/human.png",
    featured: false,
  },
  {
    id: "notebook",
    title: "NoteBook",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Full-stack notes application featuring cloud-synced storage, user authentication, and a responsive Next.js interface.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/vinaysingh-05/notebook",
    demoUrl: "https://notebook-khaki-sigma.vercel.app/",
    thumbnail: "/notwbook.png",
    featured: false,
  },
  {
    id: "hitlist",
    title: "Hitlist",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Full-stack habit tracker with monthly reset cycles, progress analytics, authentication, and row-level security.",
    technologies: ["React", "TypeScript", "Flask"],
    githubUrl: "https://github.com/vinaysingh-05/dolist",
    demoUrl: "https://dolist.lovable.app/",
    thumbnail: "/Hitlist.png",
    featured: false,
  },
  {
    id: "devstack-hub",
    title: "DevStack Hub",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Local-first code snippet manager built with Tailwind CSS and vanilla JavaScript for storing, filtering, and copying snippets offline.",
    technologies: ["HTML", "Tailwind CSS", "JavaScript"],
    githubUrl: "https://github.com/vinaysingh-05/DevStack-Hub",
    demoUrl: "https://vinaysingh-05.github.io/DevStack-Hub/",
    thumbnail: "/devstack.png",
    featured: false,
  },
  {
    id: "flyrank-internship-website",
    title: "FlyRank Internship Showcase",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Project showcase documenting applied search intelligence and ranking experiments from the FlyRank.ai ML engineering internship.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/vinaysingh-05/flyrank-internship-website",
    demoUrl: "https://flyrank-internship-website.vercel.app/",
    thumbnail: "/flyrank-ml.png",
    featured: false,
  },
  {
    id: "ai-fluency-flyrank",
    title: "AI Fluency FlyRankAI Internship",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Interactive documentation site covering AI fluency modules, GitHub API workflows, and MCP concepts from the FlyRank internship.",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/vinaysingh-05/AI-Fluency-FlyRankAI-internship",
    demoUrl: "https://vinaysingh-05.github.io/AI-Fluency-FlyRankAI-internship/",
    thumbnail: "/flyrank.png",
    featured: false,
  },
  {
    id: "Projecti-fy",
    title: "Projecti-fy",
    category: "Web & Mobile",
    type: "Web App",
    status: "In Progress",
    description:
      "Searchable developer portfolio and project archive organizing machine learning models, deep learning apps, and web software.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/vinaysingh-05/Showcase-Website",
    demoUrl: "https://projectarchive-website-kappa.vercel.app/",
    thumbnail: "/project.png",
    featured: false,
  },
  {
    id: "portfolio-v1",
    title: "Personal Portfolio",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Earlier static personal portfolio site presenting background, skills, and project links.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js"],
    githubUrl: "https://github.com/vinaysingh-05/portfolio",
    demoUrl: "https://vinaysingh-05.github.io/portfolio/",
    thumbnail: "/Portfolio.png",
    featured: false,
  },
  {
    id: "roboto",
    title: "Roboto",
    category: "Web & Mobile",
    type: "Web App",
    status: "Completed",
    description:
      "Robotics concept showcase page integrating interactive 3D Spline embeds with HTML and CSS.",
    technologies: ["HTML", "CSS", "Spline 3D"],
    githubUrl: "https://github.com/vinaysingh-05/roboto",
    demoUrl: "https://vinaysingh-05.github.io/roboto/",
    thumbnail: "/Roboto.png",
    featured: false,
  },
  {
    id: "lumora",
    title: "Lumora",
    category: "Web & Mobile",
    type: "Chrome Extension",
    status: "Completed",
    description:
      "Customizable Chrome New Tab browser extension with draggable notes, to-do lists, bookmarks, and wallpaper controls.",
    technologies: ["Manifest V3", "CSS", "JavaScript"],
    githubUrl: "https://github.com/vinaysingh-05/Lumora",
    thumbnail: "/chorme.png",
    featured: false,
  },
  {
    id: "ml-research-website",
    title: "ML Research Website",
    category: "Machine Learning",
    type: "Research Notes",
    status: "Completed",
    description:
      "Interactive machine learning research article site built with HTML, CSS, JavaScript, Chart.js, and custom SVG diagrams.",
    technologies: ["HTML", "CSS", "JavaScript", "Chart.js", "SVG"],
    archiveCategories: ["Experiments"],
    subcategories: ["ML Experiment", "Other"],
    subsubcategory: "Other",
    githubUrl: "https://github.com/vinaysingh-05/ML-research-website",
    demoUrl: "https://vinaysingh-05.github.io/ML-research-website/",
    thumbnail: "/ml-home.png",
    featured: false,
  },
  {
    id: "ev-battery-rul",
    title: "EV Battery RUL Prediction",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "Regression experiment predicting remaining useful life (RUL) of electric vehicle batteries with scikit-learn, CatBoost, and Streamlit.",
    technologies: ["Python", "scikit-learn", "CatBoost", "Streamlit"],
    archiveCategories: ["Experiments"],
    subcategories: ["ML Experiment"],
    githubUrl: "https://github.com/vinaysingh-05/EV-Battery-Remaining-Useful-life-RUL-Prediction",
    thumbnail: "/ev.png",
    featured: false,
  },
  {
    id: "household-electricity-forecaster",
    title: "Household Electricity Load Forecaster",
    category: "Machine Learning",
    type: "Regression",
    status: "Completed",
    description:
      "Time-series regression pipeline forecasting household electricity consumption using Pandas, scikit-learn, and Streamlit.",
    technologies: ["Python", "scikit-learn", "Pandas", "Streamlit"],
    archiveCategories: ["Experiments"],
    subcategories: ["ML Experiment"],
    githubUrl: "https://github.com/vinaysingh-05/Household-Electricity-Load-Forecaster",
    thumbnail: "/household.png",
    featured: false,
  },
  {
    id: "sms-email-spam-classifier",
    title: "SMS & Email Spam Classifier",
    category: "Machine Learning",
    type: "Classification",
    status: "Completed",
    description:
      "Text classification model distinguishing spam from legitimate SMS and email messages using a Voting Ensemble tuned with Optuna.",
    technologies: ["Python", "Voting Ensemble", "Optuna"],
    archiveCategories: ["NLP", "Experiments"],
    subcategories: ["Text Classification", "ML Experiment", "NLP Experiment"],
    githubUrl: "https://github.com/vinaysingh-05/Email-sms-classifier",
    thumbnail: "/spam.jpg",
    featured: false,
  },
  {
    id: "ml-learning-topics",
    title: "ML Learning Topics",
    category: "Machine Learning",
    type: "Study Archive",
    status: "Completed",
    description:
      "Structured repository of supervised and unsupervised machine learning implementations built with Python, scikit-learn, and Kaggle datasets.",
    technologies: ["Python", "scikit-learn", "Streamlit", "Kaggle"],
    archiveCategories: ["Experiments"],
    subcategories: ["ML Experiment", "Other"],
    subsubcategory: "Other",
    githubUrl: "https://github.com/vinaysingh-05/ML-Topics",
    thumbnail: "/ml.png",
    featured: false,
  },
  {
    id: "gre-admission-prediction",
    title: "GRE Admission Prediction",
    category: "Deep Learning",
    type: "ANN",
    status: "Completed",
    description:
      "Artificial neural network regression experiment predicting graduate school admission chances from academic profile scores.",
    technologies: ["Python", "TensorFlow", "Streamlit"],
    archiveCategories: ["Experiments"],
    subcategories: ["DL Experiment"],
    githubUrl:
      "https://github.com/vinaysingh-05/Deep-Learning/tree/main/Train%20DL%20Models/Regression%20DL%20model/gre-admission-prediction",
    thumbnail: "/Grd.png",
    featured: false,
  },
  {
    id: "mnist-classification-ann",
    title: "MNIST Digit Classification",
    category: "Deep Learning",
    type: "ANN",
    status: "Completed",
    description:
      "Multi-class neural network experiment classifying handwritten MNIST digits using TensorFlow and Streamlit.",
    technologies: ["Python", "TensorFlow", "Streamlit"],
    archiveCategories: ["CV", "Experiments"],
    subcategories: ["Image Classification", "DL Experiment", "CV Experiment"],
    githubUrl:
      "https://github.com/vinaysingh-05/Deep-Learning/tree/main/Train%20DL%20Models/Mutli%20Classification%20DL%20model/mnist-classification-ann",
    thumbnail: "/neuron.png",
    featured: false,
  },
  {
    id: "diabetes-risk-predictor",
    title: "Diabetes Risk Predictor (Neural Lite)",
    category: "Deep Learning",
    type: "ANN",
    status: "Completed",
    description:
      "Early quantized neural network experiment using TensorFlow Lite (TFLite) and Streamlit for tabular diabetes risk classification.",
    technologies: ["Python", "TensorFlow", "TFLite", "Streamlit"],
    archiveCategories: ["Experiments"],
    subcategories: ["DL Experiment"],
    githubUrl: "https://github.com/vinaysingh-05/Diabetes-Risk-Predictor-Neural-Lite",
    thumbnail: "/dibetes.png",
    featured: false,
  },
  {
    id: "digit-recognizer-pca",
    title: "Digit Recognizer (PCA Comparison)",
    category: "Deep Learning",
    type: "Classification",
    status: "Completed",
    description:
      "Experimental handwritten digit classifier comparing accuracy and training speed with and without Principal Component Analysis (PCA).",
    technologies: ["Python", "scikit-learn", "PCA"],
    archiveCategories: ["CV", "Experiments"],
    subcategories: ["Image Classification", "DL Experiment", "CV Experiment"],
    githubUrl: "https://github.com/vinaysingh-05/Digit-Recognizer-withPCA-withoutPCA",
    thumbnail: "/digits.png",
    featured: false,
  },
  {
    id: "bookverse-hybrid-recommender",
    title: "BookVerse AI (Hybrid Book Recommender)",
    category: "Machine Learning",
    type: "Clustering",
    status: "Completed",
    description:
      "Hybrid book recommendation and market segmentation engine combining Optuna-tuned K-Means clustering with TF-IDF + TruncatedSVD cosine similarity across 10,000+ books.",
    technologies: ["Python", "scikit-learn", "Optuna", "TF-IDF", "TruncatedSVD", "Streamlit"],
    subcategories: ["Hybrid Recommender", "Unsupervised Clustering", "Hyperparameter Tuning"],
    githubUrl: "https://github.com/vinaysingh-05/BookVerse",
    demoUrl: "https://bookverse-mnrhbelfr5myoxdj4zda28.streamlit.app/", // Replace with your deployed Streamlit URL
    thumbnail: "/bookverse.png", // Save your light/dark architecture diagram or app screenshot as public/bookverse.png
    featured: false,
  },
  {
    id: "facevision-ai",
    title: "FaceVision AI",
    category: "Deep Learning",
    type: "CNN",
    status: "Completed",
    archiveCategories: ["CV"],
    description:
      "FastAPI and deep learning computer vision API predicting age, gender, and ethnicity from facial images using ResNet-50 transfer learning and TensorFlow.",
    technologies: ["Python", "TensorFlow", "Keras", "Hugging Face", "UTKFace", "FastAPI", "Render"],
    githubUrl: "https://github.com/vinaysingh-05/FaceVision-AI",
    demoUrl: "https://facevision-ai-17wp.onrender.com/",
    thumbnail: "/facevision ai.jpg",
    featured: false,
  },
  {
    id: "facevision-era",
    title: "FaceVision Era",
    category: "Deep Learning",
    type: "CNN",
    status: "Completed",
    archiveCategories: ["CV"],
    description:
      "Interactive React + TypeScript web studio for FaceVision AI — real-time Age, Gender, and Ethnicity estimation powered by ResNet50 Multi-Task Learning, FastAPI, and LiteRT.",
    technologies: ["typescript", "Keras", "FastAPI", "OpenCV", "LiteRT", "Hugging Face", "Docker"],
    githubUrl: "https://github.com/vinaysingh-05/FaceVision-Era-website",
    demoUrl: "https://facevisionera.vercel.app/#hero",
    thumbnail: "/face vsion ai.png",
    featured: true,
  },
];

export const PROJECTS: Project[] = RAW_PROJECTS.map((project, index) => ({
  ...project,
  order: index,
  projectUrl: project.demoUrl ?? project.githubUrl ?? "#archive",
}));

export const UNIQUE_TECHNOLOGIES: string[] = Array.from(
  new Set(PROJECTS.flatMap((p) => p.technologies))
).sort((a, b) => a.localeCompare(b));

export const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  "All Projects",
  "Deep Learning",
  "Machine Learning",
  "Applied AI",
  "Generative AI",
  "Agentic AI",
  "CV",
  "NLP",
  "Automation",
  "Web & Mobile",
  "Experiments",
];

export const ARCHIVE_SUBCATEGORIES: Partial<Record<ArchiveCategory, string[]>> = {
  "Deep Learning": ["ANN", "CNN", "RNN", "LSTM", "GRU", "Autoencoder", "DL Experiment"],
  "Machine Learning": ["Regression", "Classification", "Clustering", "NLP", "ML Experiment", "Other"],
  "Applied AI": ["AI Agent", "LLM App", "NLP", "Agent Workflow"],
  "Generative AI": ["LLM", "RAG", "Multimodal", "Fine-tuning", "AI Applications"],
  "Agentic AI": ["AI Agents", "Agent Workflows", "Tool Calling", "Multi-Agent", "LangGraph"],
  CV: ["Image Classification", "Object Detection", "Face Recognition", "Segmentation"],
  NLP: ["Text Classification", "Sentiment Analysis", "NER", "Text Generation"],
  Automation: ["Workflow Automation"],
  "Web & Mobile": ["Web App", "Mobile App", "Chrome Extension"],
  Experiments: ["ML Experiment", "DL Experiment", "NLP Experiment", "CV Experiment", "Other"],
};

export const ARCHIVE_SUBSUBCATEGORIES: Record<string, string[]> = {
  "ML Experiment": ["Regression", "Classification", "Clustering", "Other"],
  "DL Experiment": ["ANN", "CNN", "RNN", "LSTM", "GRU", "Autoencoder"],
};

export function matchesArchiveHierarchy(
  project: Project,
  category: ArchiveCategory,
  subcategory: string,
  subsubcategory: string
): boolean {
  if (category === "All Projects") return true;

  const belongsToCategory =
    project.category === category ||
    (project.archiveCategories?.includes(category) ?? false);
  if (!belongsToCategory) return false;

  if (subcategory !== "All") {
    const matchesSub =
      project.type === subcategory ||
      (project.subcategories?.includes(subcategory) ?? false);
    if (!matchesSub) return false;
  }

  if (subcategory in ARCHIVE_SUBSUBCATEGORIES && subsubcategory !== "All") {
    const spec = project.subsubcategory ?? project.type;
    return spec === subsubcategory;
  }

  return true;
}

const DEFAULT_LATEST_IDS = [
  "pawvision-ai",
  "house-price-prediction",
  "deep-sentinel",
  "climate-guardian-ai",
];

const EXISTING_PROJECT_IDS = new Set([
  "pawvision-ai",
  "imagenet-vision",
  "house-price-prediction",
  "deep-sentinel",
  "polyglot-proxy-agent",
  "climate-guardian-ai",
  "friendly-wellness",
  "interview-ai",
  "ai-startup-studio",
  "my-mvp-agent",
  "fantasy-character-generator",
  "ai-dental-chatbot-automation",
  "fintech-ai",
  "airbnb-price-prediction",
  "car-price-prediction",
  "logistic-regression-visualizer",
  "smart-laptop-price-predictor",
  "offercraft-ai",
  "ipl-win-probability-predictor",
  "loanlens",
  "ai-workplace-productivity",
  "ai-startup-valuation-predictor",
  "ai-resume-screening-automation",
  "smiledental",
  "ai-dental-appointment-automation",
  "postify-app",
  "postify-website",
  "human-atlas",
  "notebook",
  "hitlist",
  "devstack-hub",
  "flyrank-internship-website",
  "ai-fluency-flyrank",
  "project-archive",
  "Projecti-fy",
  "portfolio-v1",
  "roboto",
  "lumora",
  "ml-research-website",
  "ev-battery-rul",
  "household-electricity-forecaster",
  "sms-email-spam-classifier",
  "ml-learning-topics",
  "gre-admission-prediction",
  "mnist-classification-ann",
  "diabetes-risk-predictor",
  "digit-recognizer-pca",
]);

export function isNewlyAddedProject(project: Project): boolean {
  return !EXISTING_PROJECT_IDS.has(project.id);
}

/** Puts newly added projects first, keeping original order for existing items */
export function sortWithNewFirst(projects: Project[]): Project[] {
  const newlyAdded = projects.filter(isNewlyAddedProject);
  const existing = projects.filter((p) => !isNewlyAddedProject(p));
  return [...newlyAdded, ...existing];
}

/** Automatically puts newly added projects first (newest at front), followed by defaults */
export function getLatestShelfProjects(projects: Project[]): Project[] {
  const newlyAdded = projects
    .filter(
      (p) => isNewlyAddedProject(p) || (p.latest && !DEFAULT_LATEST_IDS.includes(p.id))
    )
    .sort((a, b) => b.order - a.order);
  const defaults = DEFAULT_LATEST_IDS.map((id) =>
    projects.find((p) => p.id === id)
  ).filter((p): p is Project => Boolean(p));
  return [...newlyAdded, ...defaults];
}

