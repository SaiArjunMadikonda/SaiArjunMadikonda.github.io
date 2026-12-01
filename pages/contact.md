---
layout: page
eyebrow: Contact
lead: I'm open to conversations about platform, DevOps, SRE and database engineering roles. The fastest way to reach me is email or LinkedIn.
title: Contact
permalink: /contact/
weight: 6
---

<div class="grid-2 contact-grid">
<a class="card focus-card contact-card" href="mailto:{{ site.author.email }}">
<div class="focus-icon"><i class="fas fa-envelope" aria-hidden="true"></i></div>
<h3>Email</h3>
<p>{{ site.author.email }}</p>
</a>
<a class="card focus-card contact-card" href="{{ site.author.linkedin_url }}" target="_blank" rel="noopener">
<div class="focus-icon"><i class="fab fa-linkedin-in" aria-hidden="true"></i></div>
<h3>LinkedIn</h3>
<p>linkedin.com/in/{{ site.author.linkedin }}</p>
</a>
<a class="card focus-card contact-card" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener">
<div class="focus-icon"><i class="fab fa-github" aria-hidden="true"></i></div>
<h3>GitHub</h3>
<p>github.com/{{ site.author.github }}</p>
</a>
<div class="card focus-card contact-card">
<div class="focus-icon"><i class="fas fa-map-marker-alt" aria-hidden="true"></i></div>
<h3>Location</h3>
<p>{{ site.author.location }}</p>
</div>
</div>
