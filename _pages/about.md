---
layout: modern
permalink: /
title: "Medical Imaging & Generative AI"
description: "Minghao Zhang, a master's student at Yanshan University, researches longitudinal brain MRI generation and generative AI for medical imaging."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="hero" aria-labelledby="hero-title">
  <img class="hero-art" src="{{ '/images/research-flow.svg' | relative_url }}" alt="" fetchpriority="high" width="1100" height="820">
  <div class="container hero-content">
    <p class="eyebrow"><span class="accent-line"></span> MEDICAL IMAGING × GENERATIVE AI</p>
    <h1 id="hero-title">Understanding change.<br> <span>Imagining what's next.</span></h1>
    <p class="hero-intro">Exploring the evolving brain through<br class="desktop-break"> medical imaging and generative intelligence.</p>
    <div class="hero-actions"><a class="button button-light" href="#research">Discover my research <span aria-hidden="true">↗</span></a><a class="hero-link" href="#about">Meet Minghao Zhang <span aria-hidden="true">↓</span></a></div>
  </div>
  <div class="hero-bottom container"><span>MINGHAO ZHANG <span class="hero-name-cn">张明昊</span></span><span>Yanshan University <span class="hero-divider">/</span> M.Sc. Student</span><a href="#about" aria-label="Scroll to about section">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
</section>

<section id="about" class="about-section section-space" aria-labelledby="about-heading">
  <div class="container about-grid">
    <div class="section-intro"><p class="eyebrow">01 / ABOUT ME</p><h2 id="about-heading">Curiosity.<br> With purpose.</h2><p class="section-lead">Advancing how we see,<br> understand, and model change.</p><a class="inline-link" href="{{ '/cv/' | relative_url }}">Explore my background <span aria-hidden="true">↗</span></a></div>
    <div class="about-body"><div class="identity"><img src="{{ '/images/profile.png' | relative_url }}" alt="Minghao Zhang" width="138" height="168" loading="lazy"><div><h3>Minghao Zhang <span>张明昊</span></h3><p>Master's student in Computer Science and Technology</p><a href="https://www.ysu.edu.cn/">Yanshan University, China ↗</a></div></div><p>I study <strong>longitudinal brain MRI generation</strong> and <strong>generative modeling for medical image analysis</strong>, with a particular interest in how the brain changes over time.</p><p>My research is based at the <a href="https://cec.ysu.edu.cn/yjy/info/1014/1104.htm">AI Intelligent Monitoring and Clinical Data Laboratory</a>, part of the <a href="https://cec.ysu.edu.cn/yjy/index.htm">Health-care Industrial Technology Research Institute</a> at Yanshan University, where I also received my bachelor's degree.</p><div class="about-links"><a href="https://github.com/Ming-haoZhang">GitHub ↗</a><a href="https://orcid.org/0009-0000-7428-6054">ORCID ↗</a><a href="mailto:mhzhang60@gmail.com">Email ↗</a></div></div>
  </div>
</section>

<section id="research" class="research-section section-space" aria-labelledby="research-heading">
  <div class="container"><div class="section-heading"><div><p class="eyebrow">02 / SELECTED RESEARCH</p><h2 id="research-heading">Modeling tomorrow.<br> Starting with the brain.</h2></div><a class="inline-link" href="{{ '/publications/' | relative_url }}">View all research <span aria-hidden="true">↗</span></a></div>
  <div class="research-grid">
  {% assign research = site.publications | sort: 'date' | reverse %}
  {% for paper in research %}
    <article class="research-card"><div class="research-visual{% unless paper.permalink contains 'evoflow' %} research-visual-alt{% endunless %}" aria-hidden="true"><img src="{{ '/images/research-flow.svg' | relative_url }}" alt="" width="1100" height="820" loading="lazy"><span class="research-index">0{{ forloop.index }} / {% if paper.permalink contains 'evoflow' %}LONGITUDINAL GENERATION{% else %}COUNTERFACTUAL SYNTHESIS{% endif %}</span><span class="research-word">{% if paper.permalink contains 'evoflow' %}EvoFlow<span>Learning the dynamics of change.</span>{% else %}Beyond observation.<span>Exploring what could be.</span>{% endif %}</span><span class="visual-arrow">↗</span></div><div class="research-card-body"><div class="research-card-top"><span class="research-status">UNDER REVIEW</span><span>{{ paper.date | date: '%Y' }}</span></div><h3><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a></h3><p>{{ paper.excerpt | strip_html }}</p><div class="paper-venue">{{ paper.venue }}</div><div class="paper-meta"><span>{% if paper.permalink contains 'evoflow' %}First student author{% else %}Second student author{% endif %}</span><a href="{{ paper.url | relative_url }}" aria-label="Read about {{ paper.title | escape }}">Explore study <span aria-hidden="true">↗</span></a></div></div></article>
  {% endfor %}
  </div></div>
</section>

<section class="focus-section section-space" aria-labelledby="focus-heading"><div class="container"><div class="section-heading"><div><p class="eyebrow">03 / RESEARCH INTERESTS</p><h2 id="focus-heading">Different perspectives.<br> A clearer picture.</h2></div><p class="heading-note">Connecting generative methods with<br> questions in medical image analysis.</p></div><div class="focus-grid"><article class="focus-item"><span class="focus-symbol" aria-hidden="true">◎</span><span class="focus-number">01</span><h3>Longitudinal imaging</h3><p>Studying anatomical evolution through future 3D brain MRI prediction and identity-preserving generation.</p><span class="focus-tag">BRAIN MRI / TEMPORAL MODELING</span></article><article class="focus-item"><span class="focus-symbol" aria-hidden="true">∿</span><span class="focus-number">02</span><h3>Generative intelligence</h3><p>Exploring conditional flow matching and generative models for medical image synthesis.</p><span class="focus-tag">FLOW MATCHING / GENERATIVE AI</span></article><article class="focus-item"><span class="focus-symbol" aria-hidden="true">⌘</span><span class="focus-number">03</span><h3>Counterfactual thinking</h3><p>Modeling biomarker interventions and longitudinal phenotypes in Alzheimer's disease.</p><span class="focus-tag">COUNTERFACTUALS / DISEASE PROGRESSION</span></article></div></div></section>

<section class="journey-section section-space" aria-labelledby="journey-heading"><div class="container journey-grid"><div class="section-intro"><p class="eyebrow">04 / EXPERIENCE</p><h2 id="journey-heading">Always learning.<br> Moving forward.</h2><p class="section-lead">In the lab, in the classroom,<br> and beyond.</p><a class="inline-link" href="{{ '/cv/' | relative_url }}">View full experience <span aria-hidden="true">↗</span></a></div><div class="timeline"><article class="journey-item"><span class="journey-date">2024 — 2027 <span>EXPECTED</span></span><div><h3>M.Sc. in Computer Science & Technology</h3><p>Yanshan University · Qinhuangdao, China</p></div></article><article class="journey-item"><span class="journey-date">2023 — 2024</span><div><h3>Volunteer mathematics teacher</h3><p>Butuo Middle School · Sichuan, China</p><p class="journey-detail">One year of teaching, mentoring, and supporting students through the Graduate Student Volunteer Teaching Program.</p></div></article><article class="journey-item"><span class="journey-date">2019 — 2023</span><div><h3>B.Eng. in Computer Science & Technology</h3><p>Yanshan University · Qinhuangdao, China</p></div></article><p class="journey-footnote">Beyond research: photography, public service, and volunteering at the Beijing 2022 Olympic & Paralympic Winter Games.</p></div></div></section>

<section class="contact-section" aria-labelledby="contact-heading"><div class="container contact-grid"><div><p class="eyebrow">LET'S CONNECT</p><h2 id="contact-heading">Ideas move forward<br> through conversation.</h2><p>Open to research discussions, collaboration, and new perspectives.</p></div><div class="contact-actions"><a class="contact-email" href="mailto:mhzhang60@gmail.com">mhzhang60@gmail.com <span aria-hidden="true">↗</span></a><a class="secondary-email" href="mailto:gzmh@stumail.ysu.edu.cn">gzmh@stumail.ysu.edu.cn ↗</a></div></div></section>
