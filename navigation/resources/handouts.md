---
layout: page
title: Resource Library
permalink: /resources/handouts/
hide_title: true
show_reading_time: false
---

<div class="ocs__container ocs__resource-topic ocs__resource-library">
  <header class="ocs__resource-topic-hero">
    <p class="ocs__resources-eyebrow">My Good Brain resources</p>
    <h1>Worksheets and visual guides</h1>
    <p>These resources are stored with this site and open in a new tab. PDFs use your browser's document viewer, where download and print controls are available.</p>
  </header>

  <div class="ocs__resource-topic-content ocs-resource-library__list">
    {% assign resource_groups = site.data.mgb_resource_files | group_by: "category" %}
    {% for group in resource_groups %}
    <section aria-labelledby="resource-group-{{ forloop.index }}">
      <h2 id="resource-group-{{ forloop.index }}">{{ group.name }}</h2>
      <ul>
        {% for resource in group.items %}
        <li>
          {% if resource.available == false %}
          <span>
            <strong>{{ resource.title }}</strong>
            <span>{{ resource.format }} · {{ resource.description }}</span>
          </span>
          {% else %}
          <a href="{{ resource.file | relative_url }}" target="_blank" rel="noopener noreferrer">
            <strong>{{ resource.title }}</strong>
            <span>{{ resource.format }} · {{ resource.description }} Opens in a new tab.</span>
          </a>
          {% endif %}
        </li>
        {% endfor %}
      </ul>
    </section>
    {% endfor %}
  </div>

  <p class="ocs__resource-topic-note">These materials are educational starting points, not a diagnosis or substitute for individualized guidance from a qualified professional.</p>
</div>
