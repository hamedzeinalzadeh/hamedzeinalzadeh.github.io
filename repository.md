---
layout: page
permalink: /repository.html
title: Projects
lead: Selected work in clinical trial software, drug safety monitoring, and medical imaging.
description: Clinical research prototypes, cardiac MRI segmentation, and public code by Hamed Zeinalzadeh.
---
<section class="portfolio-section" aria-label="Selected projects">
  <article class="entry">
    <p class="period">Clinical trial prototype</p>
    <div>
      <h2 class="entry-title">ZonaGuard</h2>
      <p class="role">Trial randomization and data capture</p>
      <p>I built a prototype for the Phase I/II ZonaGuard–Shingrix vaccine trial. It covers screening, randomization, blinded kit tracking across two doses, and follow-up. Visit windows follow actual dose dates, and a seven-day diary records 22 local and systemic reactions after each dose.</p>
      <p>I tested the randomization routine with 500 seeds. Every 40-participant schedule assigned 20 people to each arm, and the difference between arms never exceeded two participants as enrollment progressed.</p>
    </div>
  </article>
  <article class="entry">
    <p class="period">Drug safety prototype</p>
    <div>
      <h2 class="entry-title">NiPad</h2>
      <p class="role">Pharmacovigilance and adverse event monitoring</p>
      <p>I built a prototype that follows adverse event reports from intake through medical review and closure. It uses the 10-question Naranjo algorithm for causality assessment and flags reactions outside a product’s known event list for review.</p>
      <p>Reviewers can compare reports by product and batch and examine time to onset, seriousness, and outcomes.</p>
    </div>
  </article>
  <article class="entry">
    <p class="period">Medical imaging</p>
    <div>
      <h2 class="entry-title">Left atrium segmentation</h2>
      <p class="role">Cardiac MRI</p>
      <p>I trained a U-Net in PyTorch on the Heart task of the Medical Segmentation Decathlon. I tracked hyperparameters and validation Dice scores in MLflow, exported the model to ONNX, and compared its predicted masks in ONNX Runtime with the original PyTorch results.</p>
    </div>
  </article>
</section>

<section class="portfolio-section">
  <h2>Public code</h2>
  <article class="entry">
    <p class="period">FastAPI · PostgreSQL</p>
    <div>
      <h3>Vulnerability API</h3>
      <p>A web service that groups vulnerability records by similarity and exposes the groups through an API.</p>
      <a class="text-link" href="https://github.com/hamedzeinalzadeh/vulnerability-api">View repository on GitHub</a>
    </div>
  </article>
</section>
