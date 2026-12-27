---
layout: modern-document
title: "CV"
permalink: /cv/
author_profile: false
redirect_from:
  - /resume
---

{% include base_path %}

Education
======
* **M.S. in Computer Science and Technology**, Yanshan University, Qinhuangdao, China — Sep. 2024 to Jun. 2027 (expected)
  * GPA: 85.9/100
* **B.Eng. in Computer Science and Technology**, Yanshan University, Qinhuangdao, China — Sep. 2019 to Jun. 2023
  * GPA: 80.9/100
  * Dissertation: *COVID-19 Detection Based on Cough Sound Feature Extraction*

Industry Experience
======
* **AI Medical Imaging Algorithm Intern (CV / Medical Imaging)**, [Canon Medical Systems (China)](https://www.canon-medical.com.cn/) — Jul. 2026 to Oct. 2026
  * Worked on automated preprocessing and cleaning of medical imaging data, including CT and MRI.
  * Contributed to radiomics analysis for clinical imaging needs.
  * Supported the development and optimization of medical imaging models, with a focus on robustness and accuracy on real-world clinical data.

Academic Experience
======
* **[AI Intelligent Monitoring and Clinical Data Laboratory](https://cec.ysu.edu.cn/yjy/info/1014/1104.htm)**, [Health-care Industrial Technology Research Institute](https://cec.ysu.edu.cn/yjy/index.htm) — Sep. 2024 to Present
  * Conduct research on longitudinal 3D brain MRI generation, counterfactual medical image synthesis, and generative modeling for Alzheimer's disease progression.
  * Developed **EvoFlow**, an evolution-guided conditional flow matching framework for identity-preserving future brain MRI prediction, as the student first author; submitted to *IEEE Transactions on Image Processing* in May 2026 and currently under review.
  * Contributed as a student second author to a *Medical Image Analysis* submission on counterfactual intervention of 3D MRI for longitudinal phenotype generation in Alzheimer's disease, which models clinically meaningful biomarker interventions through SCM-guided diffeomorphic deformation and longitudinal generation.
  * Modeled inter-visit anatomical evolution as low-energy residual fields guided by historical image differences, ROI trajectories, and clinical priors.
  * Evaluated longitudinal T1-weighted MRI cohorts including ADNI using image-fidelity metrics, regional volumetric consistency, temporal prediction performance, and ablation studies.
  * Compared proposed methods with GAN-, diffusion-, deformation-, and residual-learning baselines for longitudinal MRI generation and disease progression modeling.
  * Contributed to an NSFC proposal through literature review, research-plan organization, technical-route design, and academic writing.

Publications
======
<ul class="cv-publications">
{% for paper in site.publications reversed %}
  <li><h3><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a></h3><p>{{ paper.citation }}</p></li>
{% endfor %}
</ul>

Teaching & Public Service
======
* **Senior High School Mathematics Teacher**, Graduate Student Volunteer Teaching Program, Butuo Middle School, Butuo, Sichuan, China — Sep. 2023 to Jul. 2024
  * Taught Grade 10 mathematics and designed lesson plans, classroom exercises, and review materials for students with diverse academic foundations.
  * Provided academic mentoring and daily student support in a rural education setting through one academic year of full-time teaching.
  * Participated in the Tencent SSV Digital Volunteer Teaching Project, supporting remote volunteer teaching and educational inclusion.
* **Volunteer**, Beijing 2022 Olympic and Paralympic Winter Games, Zhangjiakou, Hebei, China — Feb. 2022 to Mar. 2022
  * Served in the media operations functional area at the National Biathlon Centre.
  * Supported photography, videography, press-related documentation, work records, and daily media-support tasks during the Games.

Leadership & Campus Service
======
* **President**, Student Union, Yanshan University — 2022 to 2023
  * Led student publicity and media communication work, including event photography, video production, news release, and visual documentation.
  * Coordinated student teams and cross-department communication for university-level student activities and public-facing reports.
* **Part-time Deputy Secretary**, Youth League Committee, School of Artificial Intelligence (School of Software), Yanshan University — Jan. 2025 to Jan. 2026
  * Assisted the Youth League Secretary with daily committee operations, student affairs, activity planning, and campus service initiatives.
  * Helped organize student-development activities and coordinated publicity, volunteer service, and event execution.

Honors & Awards
======
* Graduate First-Class Academic Scholarship, Yanshan University (twice)
* National First Prize, "AI+" Application Track, 19th "Challenge Cup" National Competition, 2025
* Provincial Second Prize, "Challenge Cup" Hebei Provincial Competition, 2025
* National Second Prize, China College Students Process Equipment Practice and Innovation Competition, 2022
* Provincial Third Prize, China Collegiate Computing Design Contest, 2021
* Merit Student and Outstanding Communist Youth League Cadre, Yanshan University, 2025
* Outstanding Volunteer, Zhangjiakou Zone, Beijing 2022 Olympic and Paralympic Winter Games, 2022

Skills & Interests
======
* **Languages**: Chinese (native), English (CET-4)
* **Computer**: Python, PyTorch, Linux
* **Research**: Medical image processing, deep learning, generative modeling
* **Interests**: Photography
