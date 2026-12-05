/* =====================================================================
   PORTFOLIO CONTENT  —  EDIT THIS FILE ONLY
   ---------------------------------------------------------------------
   Everything you will ever want to change (projects, skills, links,
   contact details, email key) lives here. Save, refresh, done.
   No build step, no npm, no framework.
   ===================================================================== */

const CONFIG = {

  /* ---------------------------------------------------------------
     1. CONTACT FORM
     ---------------------------------------------------------------
     Messages are delivered by Web3Forms (free, no backend needed).
     HOW TO SWITCH IT ON (takes ~60 seconds):
       1. Go to  https://web3forms.com
       2. Type the email you want messages delivered to  ->  Create Access Key
       3. Check that inbox, copy the access key they send
       4. Paste it below between the quotes, replacing PASTE_YOUR_KEY_HERE
     Until a real key is pasted, the form falls back to opening the
     visitor's email app with the message pre-filled (nothing is lost).
  ----------------------------------------------------------------- */
  web3formsKey: "PASTE_YOUR_KEY_HERE",

  /* ---------------------------------------------------------------
     2. IDENTITY + LINKS
  ----------------------------------------------------------------- */
  email: "abitha672003@gmail.com",
  phone: "+91 63856 64691",
  location: "Chennai, Tamil Nadu, India",
  resume: "assets/Abitha-M-Resume.pdf",

  links: {
    github:    "https://github.com/abi672003",
    linkedin:  "https://www.linkedin.com/in/abitha-m",   // <-- replace with your real LinkedIn URL
    leetcode:  "https://leetcode.com/u/abi06_leetcode",
    gfg:       "https://www.geeksforgeeks.org/user/abi06_gfg"
  },

  /* ---------------------------------------------------------------
     3. MARQUEE WORDS (the scrolling strip under the hero)
  ----------------------------------------------------------------- */
  marquee: ["Machine Learning", "NLP", "Python", "SQL", "Power BI",
            "Deep Learning", "Data Analytics", "Transformers", "EDA"],

  /* ---------------------------------------------------------------
     4. SKILL TILES   (letter = what shows on the 3D tile)
  ----------------------------------------------------------------- */
  skills: [
    { name: "Python",      letter: "Py",  tint: "#3A63E8", note: "Pandas · NumPy" },
    { name: "Java",        letter: "Jv",  tint: "#1E3FB0", note: "OOP · DSA" },
    { name: "SQL",         letter: "SQL", tint: "#2C7BE5", note: "Joins · Window fns" },
    { name: "Power BI",    letter: "BI",  tint: "#4A5FD6", note: "Dashboards" },
    { name: "Machine Learning", letter: "ML", tint: "#5A4BE0", note: "scikit-learn" },
    { name: "Deep Learning",    letter: "DL", tint: "#6C4BE8", note: "CNN · RNN" },
    { name: "NLP",         letter: "NLP", tint: "#2F6BD8", note: "Transformers" },
    { name: "Visualisation", letter: "Viz", tint: "#3E7BC9", note: "Matplotlib · Seaborn" }
  ],

  /* ---------------------------------------------------------------
     5. PROFICIENCY BARS
  ----------------------------------------------------------------- */
  bars: [
    { label: "Python & Data Wrangling", value: 90 },
    { label: "Machine Learning / Deep Learning", value: 82 },
    { label: "SQL & Databases", value: 85 },
    { label: "NLP & Transformers", value: 78 },
    { label: "Power BI & Visualisation", value: 75 }
  ],

  /* ---------------------------------------------------------------
     6. PROJECTS   <-- the part you'll swap out later
     ---------------------------------------------------------------
     To add a project: copy one { ... } block, paste it, edit the text.
     To remove one: delete its { ... } block (and the comma).
     Fields:
       title    short name
       kicker   small label above the title
       summary  1-2 lines shown on the card
       tags     technology chips
       points   bullet list shown in the pop-up
       metrics  optional little number highlights in the pop-up
       repo     GitHub link, or "" to hide the button
       demo     live demo link, or "" to hide the button
       art      visual style of the card: "vrs" | "sql" | "chart"
  ----------------------------------------------------------------- */
  projects: [
    {
      title: "Video Ranking System for DSA Education",
      kicker: "LLM · NLP · Ranking",
      summary: "Ranks YouTube DSA tutorials by teaching quality instead of popularity, using a fine-tuned language model as the judge.",
      tags: ["RLHF", "Whisper", "YouTube API v3", "LLM scoring", "Sentiment analysis"],
      points: [
        "Designed a domain-specific Video Ranking System (VRS) that scores educational videos across 10 pedagogical quality parameters.",
        "Used a fine-tuned, RLHF-trained DSA language model as a semantic evaluation oracle — replacing popularity-based ranking with knowledge-aware ranking.",
        "Built an end-to-end pipeline: YouTube Data API v3 ingestion → OpenAI Whisper transcription → LLM scoring for veracity, accuracy, completeness and conceptual clarity.",
        "Layered NLP sentiment analysis over comments to measure real engagement quality, then combined everything into a single weighted VRS score."
      ],
      metrics: [
        { n: "10", l: "quality parameters" },
        { n: "4", l: "pipeline stages" },
        { n: "RLHF", l: "tuned oracle" }
      ],
      repo: "https://github.com/abi672003",
      demo: "",
      art: "vrs"
    },
    {
      title: "AI-Driven Text-to-SQL Query Generation",
      kicker: "Transformers · NLP",
      summary: "Type a question in plain English, get back executable SQL — a fine-tuned T5 transformer trained on WikiSQL.",
      tags: ["T5", "Hugging Face", "WikiSQL", "Tokenisation", "PyTorch"],
      points: [
        "Developed an AI-driven Text-to-SQL system converting natural-language questions into executable SQL queries.",
        "Fine-tuned a T5 Transformer (Hugging Face) on the WikiSQL dataset with custom NLP preprocessing and tokenisation.",
        "Built the full training and evaluation pipeline: dataset preparation, fine-tuning loop, and prediction validation against ground-truth queries.",
        "Grew out of an internship project and became the work that pulled me into machine learning for good."
      ],
      metrics: [
        { n: "T5", l: "transformer" },
        { n: "WikiSQL", l: "dataset" },
        { n: "NL→SQL", l: "end to end" }
      ],
      repo: "https://github.com/abi672003",
      demo: "",
      art: "sql"
    },
    {
      title: "Superstore Sales Analysis & Insights",
      kicker: "EDA · Business analytics",
      summary: "A full exploratory analysis of retail sales data, surfacing regional performance and category-level profit patterns.",
      tags: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
      points: [
        "Performed data cleaning, transformation and validation on a retail sales dataset using Python (Pandas, NumPy).",
        "Conducted exploratory data analysis to isolate sales trends, seasonality and regional performance differences.",
        "Built visual stories with Matplotlib and Seaborn covering category-level margin, discount impact and top-performing segments.",
        "Translated the findings into plain-language business recommendations."
      ],
      metrics: [
        { n: "100%", l: "cleaned & validated" },
        { n: "4", l: "insight themes" },
        { n: "EDA", l: "driven" }
      ],
      repo: "https://github.com/abi672003",
      demo: "",
      art: "chart"
    }
  ],

  /* ---------------------------------------------------------------
     7. TIMELINE  (type: "work" or "study")
  ----------------------------------------------------------------- */
  timeline: [
    {
      type: "study", date: "Jul 2025 — Present", org: "VIT, Chennai",
      role: "MTech — Artificial Intelligence & Data Science",
      meta: "CGPA 8.6 · Full-time · Tamil Nadu",
      body: "Specialising in applied machine learning, deep learning and large-language-model systems."
    },
    {
      type: "work", date: "Jun — Jul 2023", org: "EZOFIS",
      role: "Intern — Digital Marketing using AI",
      meta: "Thirunelveli, Tamil Nadu · Online",
      body: "Recognised for high-performing posts and video content, then built an NLP-powered AI SQL project that redirected my career toward machine learning."
    },
    {
      type: "study", date: "2021 — 2025", org: "Ramco Institute of Technology",
      role: "BTech — Artificial Intelligence & Data Science",
      meta: "CGPA 7.96 · Full-time · Rajapalayam, Tamil Nadu",
      body: "Core foundation in data structures, databases, statistics and machine learning, alongside hackathons and an industry AI project."
    },
    {
      type: "study", date: "2019 — 2020", org: "Sri Chaitanya Techno School",
      role: "HSC — Biology & Mathematics",
      meta: "71.8% · Bangalore, Karnataka", body: ""
    },
    {
      type: "study", date: "2017 — 2018", org: "Kendriya Vidyalaya",
      role: "SSLC — CBSE", meta: "65%", body: ""
    }
  ],

  /* ---------------------------------------------------------------
     8. AWARDS + CERTIFICATES
  ----------------------------------------------------------------- */
  awards: [
    { year: "2023", rank: "1st / 7 teams", title: "AI Project Challenge",
      note: "Industry internship challenge · cash award ₹2,000" },
    { year: "2023", rank: "Top 3.3%", title: "NPTEL Deep Learning — IIT Madras",
      note: "Certified, score 49 · ranked within 1,504 candidates (MoE, Govt. of India)" },
    { year: "2024", rank: "Rank 25", title: "NCAT",
      note: "National-level aptitude competition" }
  ],

  certificates: [
    "Deep Learning — NPTEL (IIT Madras)",
    "SQL — HackerRank",
    "EDA with Pandas & Python — Udemy",
    "DataSprint Finalist — Hackathon",
    "DataQuest 2 — Hackathon",
    "Glitchon — Hackathon"
  ]
};

/* make it readable by the other scripts */
window.CONFIG = CONFIG;
