---
layout: pixel
permalink: /
title: "Research & little discoveries"
description: "Minghao Zhang is a master’s student at Yanshan University researching longitudinal brain MRI generation and generative AI for medical imaging."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="hero">
  <div class="hero-copy">
    <span class="eyebrow"><span class="status-dot"></span> A RESEARCHER'S LITTLE GARDEN</span>
    <h1>Hi, I'm Minghao<span class="pixel-star" aria-hidden="true">✳</span><br><span class="hero-last">张明昊 / Zhang.</span></h1>
    <p class="hero-intro">Exploring how AI can help us understand<br class="desktop-break"> the brain, one image at a time.</p>
    <p class="hero-detail">Master's student at <a href="https://www.ysu.edu.cn/">Yanshan University</a>.<br>Working on medical imaging & generative AI.</p>
    <div class="hero-actions"><a class="pixel-button" href="#research">Explore my research ↓</a><a class="text-link" href="mailto:mhzhang60@gmail.com">Let's connect ↗</a></div>
  </div>
  <div class="scene-window"><div class="window-bar"><span><i></i><i></i><i></i></span><span>a_place_to_think.png</span><span aria-hidden="true">▧</span></div>{% include pixel-landscape.svg %}<div class="scene-caption"><span class="status-dot"></span> Qinhuangdao, China <span>39.9° N / 119.6° E</span></div></div>
</section>
<div class="intro-strip"><span class="strip-icon" aria-hidden="true">✦</span><p>Curiosity-driven research. Thoughtful experiments. A little pixel magic.</p><span class="strip-end" aria-hidden="true">+ + +</span></div>
<div class="home-grid">
  <aside class="profile-column">
    <section class="pixel-panel profile-panel"><div class="panel-label">PLAYER PROFILE <span aria-hidden="true">▧</span></div><div class="profile-body"><img class="profile-photo" src="{{ '/images/profile.png' | relative_url }}" alt="Minghao Zhang" width="112" height="112"><h2>Minghao Zhang</h2><p class="mono muted">张明昊</p><div class="profile-status"><span class="status-dot"></span> Learning & exploring</div><dl><dt>CLASS</dt><dd>M.Sc. student</dd><dt>BASE</dt><dd>Yanshan University</dd><dt>FOCUS</dt><dd>Medical imaging + AI</dd></dl><div class="profile-links"><a href="https://github.com/Ming-haoZhang">GitHub ↗</a><a href="https://orcid.org/0009-0000-7428-6054">ORCID ↗</a><a href="https://www.linkedin.com/in/minghaozhang87b2693a5/">LinkedIn ↗</a></div><a class="profile-cv" href="{{ '/cv/' | relative_url }}">View my CV <span>↗</span></a></div></section>
    <section class="side-note"><span class="eyebrow">OFF THE CLOCK</span><p>Sometimes behind a camera.<br>Always looking a little closer.</p><span class="pixel-camera" aria-hidden="true">▣</span><span class="mono muted">photography / little moments</span></section>
  </aside>
  <div class="main-column">
    <section class="about-section" aria-labelledby="about-heading"><div class="section-heading"><h2 id="about-heading"><span>01 /</span> A little about me</h2><span aria-hidden="true">✳</span></div><p>I'm a master's student in Computer Science and Technology at <a href="https://www.ysu.edu.cn/">Yanshan University</a>, where I also received my bachelor's degree.</p><p>At the <a href="https://cec.ysu.edu.cn/yjy/info/1014/1104.htm">AI Intelligent Monitoring and Clinical Data Laboratory</a>, I study <strong>longitudinal brain MRI generation</strong> and <strong>generative modeling for medical image analysis</strong> — with a particular interest in how the brain changes over time.</p><div class="interest-tags"><span>Brain MRI</span><span>Flow matching</span><span>Counterfactual synthesis</span><span>Alzheimer's disease</span></div></section>
    <section id="research" class="research-section" aria-labelledby="research-heading"><div class="section-heading"><h2 id="research-heading"><span>02 /</span> Research in progress</h2><a href="{{ '/publications/' | relative_url }}">All research ↗</a></div>
    {% assign research = site.publications | sort: 'date' | reverse %}
    {% for paper in research %}
    <article class="research-card"><div class="research-card-top"><span class="paper-icon" aria-hidden="true">▤</span><span class="research-status">UNDER REVIEW</span><span class="mono muted">{{ paper.date | date: '%Y' }}</span></div><h3><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a></h3><p>{{ paper.excerpt | strip_html }}</p><div class="paper-meta"><span>{% if paper.permalink contains 'evoflow' %}First student author{% else %}Second student author{% endif %}</span><a href="{{ paper.url | relative_url }}" aria-label="Read about {{ paper.title | escape }}">Read more ↗</a></div><div class="paper-venue">{{ paper.venue }}</div></article>
    {% endfor %}
    </section>
    <section class="journey-section" aria-labelledby="journey-heading"><div class="section-heading"><h2 id="journey-heading"><span>03 /</span> The journey so far</h2><span aria-hidden="true">⚑</span></div><div class="journey-item"><span class="journey-date">2024 — 2027</span><div><h3>M.Sc. · Computer Science & Technology</h3><p>Yanshan University <span class="muted">/ expected Jun. 2027</span></p></div></div><div class="journey-item"><span class="journey-date">2023 — 2024</span><div><h3>A year of teaching, a lifetime of learning</h3><p>Volunteer high school mathematics teacher · Butuo, Sichuan</p></div></div><div class="journey-item"><span class="journey-date">2019 — 2023</span><div><h3>B.Eng. · Computer Science & Technology</h3><p>Yanshan University</p></div></div><p class="journey-footnote">Also part of the Beijing 2022 Olympic & Paralympic Winter Games volunteer team. <a href="{{ '/cv/' | relative_url }}">The full story ↗</a></p></section>
  </div>
</div>
<section class="contact-banner"><div><span class="eyebrow">GOOD IDEAS START WITH A CONVERSATION</span><h2>Let's grow something together<span aria-hidden="true">.</span></h2><p>Research, collaborations, or just a friendly hello — my inbox is open.</p></div><a class="pixel-button" href="mailto:mhzhang60@gmail.com">Say hello ↗</a></section>
