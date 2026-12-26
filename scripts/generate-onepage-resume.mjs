import PDFDocument from "pdfkit";
import fs from "fs";

function generateAtsOnePageResume(outputPath) {
  return new Promise((resolve, reject) => {
    // Standard A4: 595.28 x 841.89 points
    // Pure single-column, image-free, borderless-text layout for 95%+ ATS parser fidelity.
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 26, bottom: 20, left: 36, right: 36 },
      bufferPages: true,
      info: {
        Title: "Sanjai — AI & Full-Stack Systems Engineer Resume",
        Author: "Sanjai",
        Subject: "AI & Full-Stack Systems Engineer | Autonomous AI Agents, Model Security & Scalable Web Platforms",
        Keywords:
          "AI Engineer, Full-Stack Developer, Autonomous AI Agents, Python, TypeScript, Next.js, React, FastAPI, PostgreSQL, Machine Learning, MLOps, Docker, Secfoo, IEEE, SKCET",
      },
    });

    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);

    const primaryColor = "#0f172a"; // deep executive slate
    const accentColor = "#1d4ed8"; // clean link blue
    const textColor = "#111827"; // crisp dark ink
    const mutedColor = "#4b5563"; // secondary text

    const left = 36;
    const contentWidth = 595.28 - 72; // 523.28 pt

    function renderSectionHeader(title) {
      doc.moveDown(0.28);
      doc
        .fillColor(primaryColor)
        .font("Helvetica-Bold")
        .fontSize(9.2)
        .text(title, left, doc.y, { characterSpacing: 0.5 });

      const lineY = doc.y + 1.5;
      doc
        .moveTo(left, lineY)
        .lineTo(left + contentWidth, lineY)
        .lineWidth(0.85)
        .strokeColor(primaryColor)
        .stroke();

      doc.y = lineY + 3.5;
    }

    // --- HEADER (ATS-Safe Single Column) ---
    doc
      .fillColor(primaryColor)
      .font("Helvetica-Bold")
      .fontSize(20)
      .text("SANJAI", left, 26);

    doc
      .fillColor(mutedColor)
      .font("Helvetica-Bold")
      .fontSize(9.5)
      .text("AI & Full-Stack Systems Engineer  |  Autonomous AI Agents, Model Security & Scalable Web Platforms", left, doc.y + 1);

    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(8.2)
      .text("Coimbatore, Tamil Nadu, India   |   +91 9363265552   |   sanjai.sparkmail@gmail.com", left, doc.y + 2);

    doc
      .font("Helvetica")
      .fontSize(8.2)
      .fillColor(accentColor)
      .text("heysanjai.cv", left, doc.y + 1.5, { link: "https://heysanjai.cv/", underline: true, continued: true })
      .fillColor(mutedColor)
      .text("   |   ", { underline: false, continued: true })
      .fillColor(accentColor)
      .text("github.com/Sanjai-Gopal", { link: "https://github.com/Sanjai-Gopal", underline: true, continued: true })
      .fillColor(mutedColor)
      .text("   |   ", { underline: false, continued: true })
      .fillColor(accentColor)
      .text("linkedin.com/in/sanjai2306", { link: "https://www.linkedin.com/in/sanjai2306/", underline: true });

    // --- PROFESSIONAL SUMMARY ---
    renderSectionHeader("PROFESSIONAL SUMMARY");
    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(8.0)
      .lineGap(1.15)
      .text(
        "AI & Full-Stack Systems Engineer (B.Tech AI & Data Science, 9.0 CGPA) experienced in architecting autonomous multi-agent AI systems, zero-execution ML model supply-chain security tools, and production Next.js / FastAPI platforms. Proven competitive record: 1st Prize in Secfoo Competition, National Finalist at Founder Kolkata 1.0, 3rd Prize in IEEE GDTQW & BIS Hackathons, and National Rank 17 (96% score) in Data Science & Machine Learning.",
        left,
        doc.y,
        { width: contentWidth }
      );

    // --- TECHNICAL SKILLS ---
    renderSectionHeader("TECHNICAL SKILLS");
    const skills = [
      {
        label: "Languages:",
        value: "Python, TypeScript, JavaScript (ES6+), SQL, C++, Solidity, Java, HTML5, CSS3",
      },
      {
        label: "AI, Agents & ML:",
        value: "Autonomous AI Agents, Multi-Agent Systems, LLM Integration, RAG, Prompt Engineering, scikit-learn, LightGBM, HistGradientBoosting, Conformal Prediction (CQR), TensorFlow, NLP, Computer Vision, MLOps",
      },
      {
        label: "Full-Stack & Data:",
        value: "Next.js 16, React 19, FastAPI, Node.js, Express.js, Tailwind CSS, REST APIs, PostgreSQL, Supabase, Redis, SQLAlchemy, Alembic, MongoDB",
      },
      {
        label: "Security & DevOps:",
        value: "Web Crypto (ECDSA P-256), SARIF 2.1.0, SAST / Static Opcode Analysis, PyJWT, Docker, GitHub Actions, CI/CD, Playwright E2E, Vitest, Pytest, Vercel, AWS",
      },
    ];

    skills.forEach((s) => {
      doc
        .fillColor(textColor)
        .font("Helvetica-Bold")
        .fontSize(7.8)
        .text(s.label, left, doc.y, { continued: true })
        .font("Helvetica")
        .text(` ${s.value}`, { width: contentWidth, lineGap: 0.4 });
    });

    // --- ENGINEERING PROJECTS ---
    renderSectionHeader("ENGINEERING PROJECTS");

    function renderProject(title, meta, stack, url, bullets) {
      doc
        .fillColor(primaryColor)
        .font("Helvetica-Bold")
        .fontSize(8.3)
        .text(title, left, doc.y, { continued: true })
        .font("Helvetica")
        .fillColor(mutedColor)
        .fontSize(7.8)
        .text(`  |  ${meta}`, { continued: Boolean(url) });

      if (url) {
        doc
          .fillColor(mutedColor)
          .text("  |  ", { continued: true })
          .fillColor(accentColor)
          .text(url.label, { link: url.href, underline: true });
      }

      doc
        .font("Helvetica-Oblique")
        .fillColor(mutedColor)
        .fontSize(7.4)
        .text(`Stack: ${stack}`, left, doc.y);

      bullets.forEach((b) => {
        doc
          .fillColor(textColor)
          .font("Helvetica")
          .fontSize(7.65)
          .lineGap(0.5)
          .text(`• ${b}`, left + 6, doc.y, { width: contentWidth - 6 });
      });
      doc.moveDown(0.14);
    }

    renderProject(
      "WeightGuard Web — Zero-Execution AI Model & Agent Supply-Chain Security Desk",
      "Open Agentic Web Challenge",
      "JavaScript, Web Crypto (ECDSA P-256), SARIF 2.1.0, Static Opcode Analysis, Web Components",
      { label: "GitHub", href: "https://github.com/Sanjai-Gopal/weightguard-web" },
      [
        "Engineered a 100% client-side deterministic security scanner inspecting .pt, .bin, and .pkl opcode streams without executing torch.load(), blocking STACK_GLOBAL, REDUCE, posix.system, and eval/exec payloads.",
        "Implemented Jinja2 SSTI & trust_remote_code auditing, .safetensors 8-byte header validation, live Hugging Face Hub CORS scanning, and ECDSA P-256 + SHA-256 signed MBOM & SARIF 2.1.0 attestations.",
      ]
    );

    renderProject(
      "Spend It Right — AI-Native Creator Campaign Co-Pilot",
      "EnCode 2027 (IIT Guwahati × Live2.ai)",
      "Python, Multi-Agent Systems, HistGradientBoostingRegressor, Conformal Prediction (CQR), scikit-learn",
      { label: "GitHub", href: "https://github.com/Sanjai-Gopal/encode-2027-spend-it-right" },
      [
        "Architected a 4-agent orchestration pipeline (Trend Scout, Influencer Intel, Campaign Auditor, Co-Pilot Planner) converting plain-English campaign budgets into auditable creator spend plans.",
        "Trained Residual HistGradientBoostingRegressor with Conformalized Quantile Regression (80% confidence intervals) and implemented a greedy marginal-ROI knapsack optimizer supporting natural-language re-planning.",
      ]
    );

    renderProject(
      "HarvestAI — Post-Harvest Loss-Reduction & Agri-Supply-Chain Platform",
      "Full-Stack Marketplace & Logistics",
      "React 19, TypeScript, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Redis, PyJWT, Playwright",
      { label: "GitHub", href: "https://github.com/Sanjai-Gopal/Harvest_AI" },
      [
        "Built a database-backed surplus rescue marketplace and capacity-safe cold/dry storage booking system connecting farmers, buyers, storage providers, and transport operators.",
        "Implemented Alembic schema migrations, atomic stock reservation locks, PyJWT + bcrypt authentication, and automated Playwright E2E regression tests.",
      ]
    );

    renderProject(
      "CareNest AI & Swasthya Sathi AI — Autonomous Multilingual Healthcare Agents",
      "Google for Developers × Catalyst",
      "React, TypeScript, Python, FastAPI, SQLAlchemy, Autonomous Tool-Calling Agents, WCAG Accessibility",
      { label: "Live Demo", href: "https://catalyst-hackathon-lime.vercel.app" },
      [
        "Delivered multilingual clinical triage across 7 regional languages and a bilingual (Hindi/English) tool-calling workforce agent with offline resilience, achieving 100/100 Lighthouse performance.",
      ]
    );

    renderProject(
      "AQI24 & ComplyAI — Real-Time Environmental ML & BIS Compliance Platforms",
      "3rd Prize BIS · Live Telemetry",
      "React, TypeScript, Node.js, Express.js, PostgreSQL, Supabase, Multimodal Vision AI, RAG",
      { label: "Live Demo", href: "https://aqi-24.vercel.app/" },
      [
        "Deployed real-time AQI telemetry mapping and wildfire prediction REST APIs alongside ComplyAI, a multimodal ISI/hallmark verification engine that won 3rd Prize at the BIS Hackathon.",
      ]
    );

    // --- HONORS, COMPETITIONS & ACHIEVEMENTS ---
    renderSectionHeader("HONORS, COMPETITIONS & ACHIEVEMENTS");
    const achievements = [
      "1st Prize — Secfoo Competition: Engineered high-precision agentic application security review workflows, automated SAST/secret scanning, and SARIF vulnerability triage.",
      "National Finalist — Founder Kolkata 1.0: Selected among top national startup teams for architecting and pitching a scalable venture-ready software product.",
      "3rd Prize — IEEE GDTQW Competition & 3rd Prize — BIS Intercollege Hackathon: Recognized for technical architecture, applied innovation, and ComplyAI consumer compliance engine.",
      "National Rank 17 (95.97% / 96% Score) — Infotact Solutions Data Science & Machine Learning Assessment Test (ISO 9001:2015).",
      "Smart India Hackathon (SIH) 2026 & ISRO Bharatiya Antariksh Hackathon 2026: Built forensic email threat intelligence and SHA-256 Solidity custody registry (34/34 passing tests on Polygon Amoy).",
    ];

    achievements.forEach((a) => {
      doc
        .fillColor(textColor)
        .font("Helvetica")
        .fontSize(7.65)
        .lineGap(0.45)
        .text(`• ${a}`, left + 6, doc.y, { width: contentWidth - 6 });
    });

    // --- EDUCATION ---
    renderSectionHeader("EDUCATION");
    doc
      .fillColor(primaryColor)
      .font("Helvetica-Bold")
      .fontSize(8.4)
      .text("Sri Krishna College of Engineering and Technology (SKCET)", left, doc.y, { continued: true })
      .font("Helvetica")
      .fillColor(mutedColor)
      .text("  —  Coimbatore, Tamil Nadu");

    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(7.9)
      .text("B.Tech in Artificial Intelligence and Data Science  |  2025 – 2029  |  ", left, doc.y, { continued: true })
      .font("Helvetica-Bold")
      .fillColor(primaryColor)
      .text("CGPA: 9.0 / 10");

    // --- CERTIFICATIONS ---
    renderSectionHeader("CERTIFICATIONS");
    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(7.65)
      .lineGap(0.5)
      .text(
        "DeepLearning.AI (Andrew Ng): Deep Learning Specialization, Neural Networks, Hyperparameter Tuning  •  NPTEL IIT Madras: Python for Data Science (Elite 70%)  •  Google: AI Essentials & Data Analytics Professional Certificates  •  IIIT Hyderabad: Computer Organization  •  IBM: Cloud Computing & Git/GitHub",
        left,
        doc.y,
        { width: contentWidth }
      );

    const range = doc.bufferedPageRange();
    console.log(`ATS Resume generated with ${range.count} page(s).`);

    doc.end();

    stream.on("finish", () => {
      resolve(range.count);
    });
    stream.on("error", reject);
  });
}

async function run() {
  const target = "C:/Users/sanja/.gemini/antigravity/scratch/sanjai.dev/public/resume.pdf";
  const count = await generateAtsOnePageResume(target);
  if (count !== 1) {
    console.warn(`Warning: Resume spilled onto ${count} pages!`);
  }
  console.log(`Saved ATS-optimized resume to ${target}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
