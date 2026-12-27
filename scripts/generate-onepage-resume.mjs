import PDFDocument from "pdfkit";
import fs from "fs";

function generateAtsOnePageResume(outputPath) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 24, bottom: 18, left: 36, right: 36 },
      bufferPages: true,
      info: {
        Title: "SANJAI G — AI & Full-Stack Systems Engineer Resume",
        Author: "SANJAI G",
        Subject: "AI & Full-Stack Systems Engineer",
        Keywords:
          "SANJAI G, AI Engineer, Full-Stack Developer, Autonomous AI Agents, Python, TypeScript, Next.js, React, FastAPI, PostgreSQL, Machine Learning, MLOps, Docker, Secfoo, IEEE, SKCET",
      },
    });

    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);

    const primaryColor = "#0f172a";
    const accentColor = "#1d4ed8";
    const textColor = "#111827";
    const mutedColor = "#4b5563";

    const left = 36;
    const contentWidth = 595.28 - 72;

    function renderSectionHeader(title) {
      doc.moveDown(0.28);
      doc
        .fillColor(primaryColor)
        .font("Helvetica-Bold")
        .fontSize(9.2)
        .text(title, left, doc.y, { characterSpacing: 0.4 });

      const lineY = doc.y + 1.5;
      doc
        .moveTo(left, lineY)
        .lineTo(left + contentWidth, lineY)
        .lineWidth(0.9)
        .strokeColor(primaryColor)
        .stroke();

      doc.y = lineY + 3.5;
    }

    // --- CENTERED EXECUTIVE HEADER ---
    doc
      .fillColor(primaryColor)
      .font("Helvetica-Bold")
      .fontSize(20)
      .text("SANJAI G", left, 24, { width: contentWidth, align: "center" });

    doc
      .fillColor(textColor)
      .font("Helvetica-Bold")
      .fontSize(9.5)
      .text("AI & Full-Stack Systems Engineer", left, doc.y + 1, {
        width: contentWidth,
        align: "center",
      });

    doc
      .fillColor(mutedColor)
      .font("Helvetica")
      .fontSize(8.2)
      .text("Coimbatore, Tamil Nadu, India  |  +91 9363265552  |  ", left, doc.y + 2, {
        width: contentWidth,
        align: "center",
        continued: true,
      })
      .fillColor(accentColor)
      .text("sanjai.sparkmail@gmail.com", {
        link: "mailto:sanjai.sparkmail@gmail.com",
        underline: false,
      });

    doc
      .font("Helvetica")
      .fontSize(8.2)
      .fillColor(accentColor)
      .text("heysanjai.cv", left, doc.y + 1.5, {
        width: contentWidth,
        align: "center",
        link: "https://heysanjai.cv/",
        continued: true,
      })
      .fillColor(mutedColor)
      .text("  |  ", { continued: true })
      .fillColor(accentColor)
      .text("github.com/Sanjai-Gopal", {
        link: "https://github.com/Sanjai-Gopal",
        continued: true,
      })
      .fillColor(mutedColor)
      .text("  |  ", { continued: true })
      .fillColor(accentColor)
      .text("linkedin.com/in/sanjai2306", {
        link: "https://www.linkedin.com/in/sanjai2306/",
      });

    // --- PROFESSIONAL SUMMARY ---
    renderSectionHeader("PROFESSIONAL SUMMARY");
    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(8.0)
      .lineGap(1.15)
      .text(
        "AI & Full-Stack Systems Engineer (B.Tech AI & Data Science, 9.0 CGPA) building autonomous multi-agent AI systems, zero-execution ML model supply-chain security tools and production Next.js / FastAPI platforms. Competitive record: 1st Prize in Secfoo Competition, National Finalist at Founder Kolkata 1.0, 3rd Prize in IEEE GDTQW and BIS Hackathons, and National Rank 17 (96%) in Data Science & Machine Learning.",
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
        value:
          "Autonomous AI Agents, Multi-Agent Systems, LLM Integration, RAG, Prompt Engineering, scikit-learn, LightGBM, HistGradientBoosting, Conformal Prediction (CQR), TensorFlow, NLP, Computer Vision, MLOps",
      },
      {
        label: "Full-Stack & Data:",
        value:
          "Next.js, React, FastAPI, Node.js, Express.js, Tailwind CSS, REST APIs, PostgreSQL, Supabase, Redis, SQLAlchemy, Alembic, MongoDB",
      },
      {
        label: "Security & DevOps:",
        value:
          "Web Crypto (ECDSA P-256), SARIF 2.1.0, SAST / Static Opcode Analysis, PyJWT, Docker, GitHub Actions, CI/CD, Playwright E2E, Vitest, Pytest, Vercel, AWS",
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

    function renderProject(title, meta, stack, urlLabel, urlHref, bullets) {
      doc
        .fillColor(primaryColor)
        .font("Helvetica-Bold")
        .fontSize(8.3)
        .text(title, left, doc.y, { continued: true })
        .font("Helvetica-Oblique")
        .fillColor(mutedColor)
        .fontSize(7.8)
        .text(`  |  ${meta}`);

      doc
        .font("Helvetica-Bold")
        .fillColor(textColor)
        .fontSize(7.4)
        .text("Stack: ", left, doc.y, { continued: true })
        .font("Helvetica")
        .fillColor(mutedColor)
        .text(stack, { continued: Boolean(urlLabel) });

      if (urlLabel && urlHref) {
        doc
          .fillColor(accentColor)
          .text(`   ${urlLabel}`, { link: urlHref, underline: false });
      } else {
        doc.text("");
      }

      bullets.forEach((b) => {
        doc
          .fillColor(textColor)
          .font("Helvetica")
          .fontSize(7.65)
          .lineGap(0.45)
          .text(`• ${b}`, left + 6, doc.y, { width: contentWidth - 6 });
      });
      doc.moveDown(0.14);
    }

    renderProject(
      "WeightGuard Web — Zero-Execution AI Model & Agent Supply-Chain Security Desk",
      "Open Agentic Web Challenge",
      "JavaScript, Web Crypto (ECDSA P-256), SARIF 2.1.0, Opcode Analysis, Web Components",
      "github.com/Sanjai-Gopal/weightguard-web",
      "https://github.com/Sanjai-Gopal/weightguard-web",
      [
        "Engineered a 100% client-side deterministic scanner that inspects .pt, .bin and .pkl opcode streams without executing torch.load(), flagging STACK_GLOBAL, REDUCE, posix.system and eval/exec payloads.",
        "Implemented Jinja2 SSTI and trust_remote_code auditing, .safetensors header validation, live Hugging Face Hub scanning, and ECDSA P-256 + SHA-256 signed MBOM and SARIF 2.1.0 attestations.",
      ]
    );

    renderProject(
      "Spend It Right — AI-Native Creator Campaign Co-Pilot",
      "EnCode 2027 (IIT Guwahati × Live2.ai)",
      "Python, Multi-Agent Systems, HistGradientBoosting, CQR, scikit-learn",
      "github.com/Sanjai-Gopal/encode-2027-spend-it-right",
      "https://github.com/Sanjai-Gopal/encode-2027-spend-it-right",
      [
        "Architected a 4-agent orchestration pipeline (Trend Scout, Influencer Intel, Campaign Auditor, Co-Pilot Planner) converting plain-English budgets into auditable creator spend plans.",
        "Trained a Residual HistGradientBoostingRegressor with Conformalized Quantile Regression (80% confidence intervals) and built a greedy marginal-ROI knapsack optimizer with natural-language re-planning.",
      ]
    );

    renderProject(
      "HarvestAI — Post-Harvest Loss-Reduction & Agri-Supply-Chain Platform",
      "personal project",
      "React, TypeScript, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Redis, PyJWT, Playwright",
      "github.com/Sanjai-Gopal/Harvest_AI",
      "https://github.com/Sanjai-Gopal/Harvest_AI",
      [
        "Built a database-backed surplus-rescue marketplace and capacity-safe cold/dry storage booking platform connecting farmers, buyers, storage providers and transport operators.",
        "Implemented Alembic migrations, atomic capacity reservation, PyJWT + bcrypt authentication, 63 pytest tests and Playwright E2E regression tests.",
      ]
    );

    renderProject(
      "CareNest AI — Multilingual Elderly-Care & Medication Agent",
      "PromptWars × Catalyst",
      "React, TypeScript, Gemini API, Vitest, GitHub Actions",
      "catalyst-hackathon-lime.vercel.app",
      "https://catalyst-hackathon-lime.vercel.app",
      [
        "Delivered a 7-language interface with voice commands, Gemini medication-interaction checks, prescription OCR and emergency SOS routing, backed by 128 passing tests and CI.",
      ]
    );

    renderProject(
      "AQI24 & ComplyAI — Real-Time Environmental ML & BIS Compliance Platforms",
      "team projects",
      "React, TypeScript, FastAPI, scikit-learn, LightGBM, Docker, Multimodal Vision AI, RAG",
      "aqi-24.vercel.app",
      "https://aqi-24.vercel.app/",
      [
        "Built the AQI24 FastAPI service serving 4 ML models (temperature, dew point, wildfire, near-real-time wildfire) behind API-key auth and rate limiting; co-built ComplyAI, a multimodal ISI/hallmark verification engine (3rd Prize, BIS Hackathon).",
      ]
    );

    // --- HONORS & COMPETITIONS ---
    renderSectionHeader("HONORS & COMPETITIONS");
    const honors = [
      {
        lead: "1st Prize — Secfoo Competition:",
        rest: " agentic application-security review workflows, SAST / secret-scanning pipelines, SARIF-compliant triage.",
      },
      {
        lead: "National Finalist — Founder Kolkata 1.0:",
        rest: " selected among top national startup teams to pitch a venture-ready product.",
      },
      {
        lead: "3rd Prize — IEEE GDTQW Competition; 3rd Prize — BIS Intercollege Hackathon",
        rest: " (ComplyAI compliance engine).",
      },
      {
        lead: "National Rank 17 (95.97%)",
        rest: " — Infotact Solutions Data Science & Machine Learning Assessment Test (ISO 9001:2015).",
      },
      {
        lead: "SIH 2026 (Team Dino Coders):",
        rest: " forensic email threat intelligence with a SHA-256 Solidity custody registry on Polygon Amoy, 34/34 contract tests passing. ISRO Bharatiya Antariksh Hackathon 2026 participant.",
      },
    ];

    honors.forEach((h) => {
      doc
        .fillColor(textColor)
        .font("Helvetica-Bold")
        .fontSize(7.65)
        .lineGap(0.45)
        .text(`• ${h.lead}`, left + 6, doc.y, { width: contentWidth - 6, continued: true })
        .font("Helvetica")
        .text(h.rest);
    });

    // --- EDUCATION ---
    renderSectionHeader("EDUCATION");
    doc
      .fillColor(primaryColor)
      .font("Helvetica-Bold")
      .fontSize(8.3)
      .text("Sri Krishna College of Engineering and Technology (SKCET) — Coimbatore, Tamil Nadu", left, doc.y, {
        width: contentWidth - 90,
        continued: true,
      })
      .font("Helvetica")
      .fillColor(mutedColor)
      .text("2025 – 2029", { align: "right" });

    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(7.9)
      .text("B.Tech in Artificial Intelligence and Data Science  |  CGPA: 9.0 / 10", left, doc.y);

    // --- CERTIFICATIONS ---
    renderSectionHeader("CERTIFICATIONS");
    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(7.65)
      .lineGap(0.5)
      .text(
        "DeepLearning.AI: Neural Networks and Deep Learning, Hyperparameter Tuning, Structuring ML Projects  •  NPTEL IIT Madras: Python for Data Science (Elite, 70%)  •  Google: AI Professional, Data Analytics Professional  •  IIIT Hyderabad: Computer Organization  •  IBM: Cloud Computing, Git & GitHub",
        left,
        doc.y,
        { width: contentWidth }
      );

    const range = doc.bufferedPageRange();
    console.log(`ATS Resume generated with ${range.count} page(s).`);

    doc.end();
    stream.on("finish", () => resolve(range.count));
    stream.on("error", reject);
  });
}

async function run() {
  const target = "C:/Users/sanja/.gemini/antigravity/scratch/sanjai.dev/public/resume.pdf";
  const count = await generateAtsOnePageResume(target);
  if (count !== 1) {
    console.warn(`Warning: Resume spilled onto ${count} pages!`);
  }
  console.log(`Saved resume to ${target}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
