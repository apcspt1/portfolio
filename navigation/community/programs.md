---
layout: page
title: Community Programs
permalink: /community/programs/
hide_title: true
show_reading_time: false
---

<div class="ocs__container ocs__community-programs">
  <figure class="ocs__community-programs-image">
    <div class="ocs__community-programs-photo">
      <img src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1721771575709-74GK5689CXHT255B85JK/unsplash-image-tmJ-5p72vaQ.jpg?format=1600w" alt="Photo from My Good Brain's art and mental wellness workshops" loading="lazy">
      <div class="ocs__community-programs-copy">
        <h1>Community Programs</h1>
        <p class="ocs__community-eyebrow">Creative support for growing minds</p>
        <p class="ocs__lead">Explore My Good Brain programs, workshops, and resources that bring art, play, and emotional wellness into community life.</p>
      </div>
    </div>
    <figcaption></figcaption>
  </figure>

  <section class="ocs__card ocs__community-program-controls" aria-label="Find a program">
    <div class="ocs__field">
      <label class="ocs__label" for="mgbSearchInput">Search programs</label>
      <input type="search" id="mgbSearchInput" class="ocs__input" placeholder="" oninput="filterPrograms()">
    </div>

    <div class="ocs__community-filters" role="group" aria-label="Filter programs by category">
      <button type="button" class="ocs__btn pill accent fill mgb-filter-btn active" aria-pressed="true" onclick="filterCategory('all', this)">All Programs</button>
      <button type="button" class="ocs__btn pill mgb-filter-btn" aria-pressed="false" onclick="filterCategory('Youth', this)">Youth &amp; Kids</button>
      <button type="button" class="ocs__btn pill mgb-filter-btn" aria-pressed="false" onclick="filterCategory('Family', this)">Family Outreach</button>
      <button type="button" class="ocs__btn pill mgb-filter-btn" aria-pressed="false" onclick="filterCategory('Workshops', this)">Workshops &amp; Kits</button>
      <button type="button" class="ocs__btn pill mgb-filter-btn" aria-pressed="false" onclick="filterCategory('Media', this)">Media &amp; Arts</button>
    </div>
  </section>

  <section class="ocs__community-program-grid" id="mgbGrid" aria-label="Community programs">
    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Family" data-title="San Diego Military Families">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1773180586469-4EBY4RXTNIE56GQ9QB6B/unsplash-image-fXkoHG4dYxA.jpg?format=900w" alt="A multigenerational family gathered together outdoors" loading="lazy">
      <div>
        <span class="ocs__badge">Family Outreach</span>
        <h2>San Diego Military Families</h2>
        <p class="ocs__text">Explore family and caregiver resources alongside My Good Brain programs for children and families.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/veteran-families/' | relative_url }}" class="ocs__btn accent fill">Visit Program <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Family" data-title="Homeschool & Charter Families">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1784049933519-62NZOPEYQOABZ5IGRQ8K/unsplash-image-lUaaKCUANVI.jpg?format=900w" alt="Creative enrichment and art learning" loading="lazy">
      <div>
        <span class="ocs__badge">Family Outreach</span>
        <h2>Homeschool &amp; Charter Families</h2>
        <p class="ocs__text">Learn how families and teachers can request My Good Brain enrichment services through charter schools.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/enrichment/' | relative_url }}" class="ocs__btn accent fill">Visit Program <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Workshops" data-title="MGB Tool Kit">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1614110222520-HR6Z1CKO0E6I4CE2RYUW/AdobeStock_354307139.jpeg?format=900w" alt="Children creating art together" loading="lazy">
      <div>
        <span class="ocs__badge">Workshops &amp; Kits</span>
        <h2>MGB Tool Kit</h2>
        <p class="ocs__text">A school-based program with art activities that introduce topics such as mindfulness and stress management.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/tool-kit/' | relative_url }}" class="ocs__btn accent fill">Explore the Tool Kit <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Workshops" data-title="Art x Mental Wellness Workshops">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/90ab2abe-a907-4e62-bd39-8c2b770fcd45/AdobeStock_671974002.jpeg?format=900w" alt="A caregiver and child making art together" loading="lazy">
      <div>
        <span class="ocs__badge">Workshops &amp; Kits</span>
        <h2>Art x Mental Wellness Workshops</h2>
        <p class="ocs__text">Free, one-hour community workshops pair mental wellness topics with related arts and crafts activities.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/art-wellness-workshops/' | relative_url }}" class="ocs__btn accent fill">View Program <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Youth" data-title="Kids at Heart">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/895d709e-1c53-4e12-a666-4d6b028641e8/AdobeStock_958135879.jpeg?format=900w" alt="A young person enjoying a creative activity" loading="lazy">
      <div>
        <span class="ocs__badge">Youth &amp; Kids</span>
        <h2>Kids at Heart</h2>
        <p class="ocs__text">Discover My Good Brain’s activities and resources for young people and families.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/kids-at-heart/' | relative_url }}" class="ocs__btn accent fill">Explore Program <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Youth" data-title="Little Sound Minds">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/0ece717c-d878-4b06-874a-3383963d8cf8/barnabas-piper-58VOzWsH8rA-unsplash.jpg?format=900w" alt="A young child playing outdoors" loading="lazy">
      <div>
        <span class="ocs__badge">Youth &amp; Kids</span>
        <h2>Little Sound Minds</h2>
        <p class="ocs__text">Explore early-childhood resources, including caregiver guidance for helping little ones through big feelings.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/little-sound-minds/' | relative_url }}" class="ocs__btn accent fill">Explore Program <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Youth" data-title="Little Mess Club">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/a7b6316f-58cf-4c87-b70a-ecb1c78dd47f/AdobeStock_590576878.jpeg?format=900w" alt="Colorful materials ready for a children's art activity" loading="lazy">
      <div>
        <span class="ocs__badge">Youth &amp; Kids</span>
        <h2>Little Mess Club</h2>
        <p class="ocs__text">Find creative ways to make room for exploration, play, and emotional expression.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/little-mess-club/' | relative_url }}" class="ocs__btn accent fill">Explore Program <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Media" data-title="Podcast">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1708123694619-MDKSKGR0Y68I1YQZKXH6/image-asset.jpeg?format=900w" alt="My Good Brain podcast host" loading="lazy">
      <div>
        <span class="ocs__badge">Media &amp; Arts</span>
        <h2>My Good Brain Podcast</h2>
        <p class="ocs__text">Discussions and interviews highlighting youth mental health and art stories.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/podcast/' | relative_url }}" class="ocs__btn accent fill">Listen Now <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Media" data-title="Sunday Art Club">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1645816341757-YTSTSVI6W9XG78WTDDSE/AdobeStock_91745108.jpeg?format=900w" alt="Sunday Art Club creative materials" loading="lazy">
      <div>
        <span class="ocs__badge">Media &amp; Arts</span>
        <h2>Sunday Art Club</h2>
        <p class="ocs__text">Free, on-demand arts and crafts videos that introduce social-emotional learning themes at home.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/sunday-art-club/' | relative_url }}" class="ocs__btn accent fill">Watch activities <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>

    <article class="ocs__card ocs__community-program-card mgb-card" data-category="Media" data-title="Teen Creative Arts">
      <img class="ocs__community-program-card-image" src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/da50b3d0-aea7-4fbd-9bef-fcf78502c6b9/AdobeStock_1352603724.jpeg?format=900w" alt="Teen creative arts program" loading="lazy">
      <div>
        <span class="ocs__badge">Media &amp; Arts</span>
        <h2>Teen Creative Arts</h2>
        <p class="ocs__text">A dedicated space for adolescents to express self-identity and relieve stress.</p>
      </div>
      <div class="ocs__links">
        <a href="{{ '/programs/teen-creative-arts/' | relative_url }}" class="ocs__btn accent fill">Explore Program <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>
  </section>
</div>

<script>
let currentCategory = 'all';

function filterPrograms() {
  const query = document.getElementById('mgbSearchInput').value.toLowerCase();
  const cards = document.querySelectorAll('#mgbGrid [data-category]');

  cards.forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const category = card.getAttribute('data-category');
    card.hidden = !(title.includes(query) && (currentCategory === 'all' || category === currentCategory));
  });
}

function filterCategory(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll('.mgb-filter-btn').forEach(btn => {
    const isActive = btn === btnElement;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('accent', isActive);
    btn.classList.toggle('fill', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  filterPrograms();
}
</script>
