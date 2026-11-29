---
layout: home
role: AI/ML Software Engineer and Data Scientist
---

<section class="hero" aria-labelledby="name">
  <div class="intro">
    <p class="kicker">{{ page.role }}</p>
    <h1 id="name">Hamed<br>Zeinalzadeh</h1>
    <p class="intro-copy">I build search and analytics systems. My recent work helps recruiters find candidates and lets teams ask questions about their data in English and Persian.</p>
    <div class="actions">
      <a class="button" href="{{ site.cv | relative_url }}" download>Download CV <span>PDF</span></a>
      <a class="text-link" href="mailto:{{ site.email }}">Email me</a>
    </div>
  </div>
  <img class="portrait" src="{{ '/assets/portrait.webp' | relative_url }}" width="352" height="352" alt="Portrait of Hamed Zeinalzadeh">
</section>

<section class="portfolio-section" id="experience" aria-labelledby="experience-title">
  <h2 id="experience-title">Experience</h2>
  <article class="entry">
    <p class="period">Nov 2025 – Nov 2026</p>
    <div>
      <h3>Aryogen Pharmed</h3>
      <p class="role">AI Software Engineer</p>
      <p>I built <strong>Omega BI</strong> so teams could connect operational data, build reports, and ask questions in English or Persian. Its Python pipelines loaded data into ClickHouse and kept the previous dataset available during refreshes. The analytics assistant validated generated SQL before running it with read-only access.</p>
      <p>For <strong>Synchro</strong>, I built the FastAPI and PostgreSQL backend for team boards, approvals, and meeting requests. Authenticated WebSockets supported chat, presence, notifications, and screen-sharing signaling.</p>
    </div>
  </article>
  <article class="entry">
    <p class="period">Oct 2022 – Aug 2025</p>
    <div>
      <h3>IranTalent</h3>
      <p class="role">Senior AI Engineer</p>
      <p>I built a résumé ingestion service that extracted text from digital files and used OCR for scans. A parsing pipeline used GPT-4o mini to turn that text into structured candidate profiles.</p>
      <p>I used XLM-RoBERTa to match profiles to job categories, prototyped vector retrieval in Qdrant, and combined keyword and vector search in Elasticsearch for recruiters.</p>
    </div>
  </article>
  <article class="entry">
    <p class="period">Jan 2021 – Jul 2022</p>
    <div>
      <h3>High Performance Computing Research Center</h3>
      <p class="role">Big Data Specialist</p>
      <p>I automated Linux node setup and Apache Spark configuration with Bash and Python, maintained a cluster across multiple hosts, and ran distributed machine learning and analytics workloads.</p>
    </div>
  </article>
</section>
