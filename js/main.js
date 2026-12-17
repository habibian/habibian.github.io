// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      // Close mobile menu if open
      const navbarCollapse = document.getElementById('navbar-content');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: true
        });
      }
    }
  });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Function to load content from external HTML files
function loadContentFromFile(filePath, targetSelector, sourceSelector) {
  console.log(`Attempting to load ${filePath}...`);
  
  // Check if we're using file:// protocol (won't work with fetch)
  if (window.location.protocol === 'file:') {
    console.error('Cannot use fetch with file:// protocol. Please use a local web server.');
    console.error('You can start a local server with: python -m http.server 8000');
    return;
  }
  
  fetch(filePath)
    .then(response => {
      console.log(`Response status for ${filePath}:`, response.status);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then(html => {
      console.log(`Received HTML from ${filePath}, length:`, html.length);
      // Create a temporary DOM element to parse the HTML
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      
      // Find the section content in the loaded HTML
      const sourceElement = doc.querySelector(sourceSelector);
      const targetElement = document.querySelector(targetSelector);
      
      console.log(`Source element found:`, !!sourceElement);
      console.log(`Target element found:`, !!targetElement);
      
      if (sourceElement && targetElement) {
        // Extract the inner content (everything inside the section tag)
        targetElement.innerHTML = sourceElement.innerHTML;
        console.log(`✓ Successfully loaded content from ${filePath}`);
        
        // Initialize pagination for publications section
        if (filePath === 'publications.html' && sourceSelector === 'section#publications') {
          // Wait for DOM to update, then initialize pagination
          setTimeout(() => {
            initializePublicationsPagination();
          }, 50);
        }
        
        // Initialize pagination for news section
        if (filePath === 'news.html' && sourceSelector === 'section#news') {
          // Wait for DOM to update, then initialize pagination
          setTimeout(() => {
            initializeNewsPagination();
          }, 50);
        }
        
        // Initialize pagination for demos section
        if (filePath === 'demos.html' && sourceSelector === 'section#demos') {
          // Wait for DOM to update, then initialize pagination
          setTimeout(() => {
            initializeDemosPagination();
          }, 50);
        }
        
        // Initialize pagination for talks section
        if (filePath === 'talks.html' && sourceSelector === 'section#talks') {
          // Wait for DOM to update, then initialize pagination
          setTimeout(() => {
            initializeTalksPagination();
          }, 50);
        }
      } else {
        if (!sourceElement) {
          console.error(`Could not find source element: ${sourceSelector} in ${filePath}`);
        }
        if (!targetElement) {
          console.error(`Could not find target element: ${targetSelector}`);
        }
      }
    })
    .catch(error => {
      console.error(`✗ Error loading ${filePath}:`, error);
      console.error('This might be due to CORS restrictions or file:// protocol. Try using a local web server.');
    });
}

// Set active nav link based on current page and load content
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html') || (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Check if target elements exist (meaning we're on index.html) - load content from separate files
  const newsContent = document.querySelector('#news-content');
  const publicationsContent = document.querySelector('#publications-content');
  const demosContent = document.querySelector('#demos-content');
  const talksContent = document.querySelector('#talks-content');
  
  if (newsContent || publicationsContent || demosContent || talksContent) {
    console.log('Detected index.html - Loading content from separate HTML files...');
    if (newsContent) {
      loadContentFromFile('news.html', '#news-content', 'section#news');
    }
    if (publicationsContent) {
      loadContentFromFile('publications.html', '#publications-content', 'section#publications');
    }
    if (demosContent) {
      loadContentFromFile('demos.html', '#demos-content', 'section#demos');
    }
    if (talksContent) {
      loadContentFromFile('talks.html', '#talks-content', 'section#talks');
    }
  } else {
    // If we're on publications.html directly, initialize pagination
    const publicationsSection = document.querySelector('section#publications');
    if (publicationsSection) {
      initializePublicationsPagination();
    }
    
    // If we're on news.html directly, initialize pagination
    const newsSection = document.querySelector('section#news');
    if (newsSection) {
      initializeNewsPagination();
    }
    
    // If we're on demos.html directly, initialize pagination
    const demosSection = document.querySelector('section#demos');
    if (demosSection) {
      initializeDemosPagination();
    }
    
    // If we're on talks.html directly, initialize pagination
    const talksSection = document.querySelector('section#talks');
    if (talksSection) {
      initializeTalksPagination();
    }
    
    // If we're on team.html directly, initialize pagination for all team sections
    const internSupervisionSection = document.querySelector('section#intern-supervision');
    if (internSupervisionSection) {
      initializeTeamSectionPagination('intern-supervision', 'intern-supervision');
    }
    
    const techLeadershipSection = document.querySelector('section#tech-leadership');
    if (techLeadershipSection) {
      initializeTeamSectionPagination('tech-leadership', 'tech-leadership');
    }
    
    const managementSection = document.querySelector('section#management');
    if (managementSection) {
      initializeTeamSectionPagination('management', 'management');
    }
    
    const academicSupervisionSection = document.querySelector('section#academic-supervision');
    if (academicSupervisionSection) {
      initializeTeamSectionPagination('academic-supervision', 'academic-supervision');
    }
    
    const academicCollaboratorsSection = document.querySelector('section#academic-collaborators');
    if (academicCollaboratorsSection) {
      initializeTeamSectionPagination('academic-collaborators', 'academic-collaborators');
    }
    
    const myMentorsSection = document.querySelector('section#my-mentors');
    if (myMentorsSection) {
      initializeTeamSectionPagination('my-mentors', 'my-mentors');
    }
  }
});

// Publications: topic and venue filters, and pagination
const PUBLICATION_TOPICS = [
  ['effgen', 'Efficient generative models'],
  ['driving', 'Simulation & Planning'],
  ['3d', '3D reconstruction & generation'],
  ['effvideo', 'Efficient video architectures'],
  ['effvlm', 'Efficient VLMs'],
  ['compression', 'Video compression'],
  ['understanding', 'Video understanding']
];

function initializePublicationsPagination() {
  const publicationsSection = document.querySelector('section#publications');
  if (!publicationsSection) return;

  // Check if pagination already exists
  if (publicationsSection.querySelector('.publications-pagination')) {
    return;
  }

  const row = publicationsSection.querySelector('.row');
  if (!row) return;

  // Upcoming papers always come first; everything else keeps its order
  Array.from(row.querySelectorAll('.col-md-6'))
    .filter((card) => card.querySelector('.venue-upcoming'))
    .reverse()
    .forEach((card) => row.prepend(card));

  const cards = Array.from(row.querySelectorAll('.col-md-6'));
  if (cards.length === 0) return;

  const cardsPerPage = 8;
  let currentPage = 1;
  let matching = cards;
  let activeTopic = '';
  let activeVenue = '';

  // Venue chips: top venues first (workshops grouped with them, CVPRW -> CVPR),
  // every other venue under "Others", then arXiv and Upcoming
  const topVenues = ['CVPR', 'ICCV', 'ECCV', 'ICLR', 'NeurIPS', 'ICML'];
  const venueOf = (card) => {
    const badge = card.querySelector('.venue');
    if (!badge) return '';
    if (badge.classList.contains('venue-preprint')) return 'arXiv';
    if (badge.classList.contains('venue-upcoming')) return 'Upcoming';
    const strong = badge.querySelector('strong');
    const name = strong ? strong.textContent.trim() : badge.textContent.trim().replace(/\s*\d{4}$/, '');
    const main = /^[A-Za-z]{3,}W$/.test(name) ? name.slice(0, -1) : name;
    return topVenues.includes(main) ? main : 'Others';
  };
  const venueCounts = {};
  cards.forEach((card) => {
    card.dataset.venue = venueOf(card);
    if (card.dataset.venue) venueCounts[card.dataset.venue] = (venueCounts[card.dataset.venue] || 0) + 1;
  });
  // Other venues get no link of their own; they show under All
  // Published venues with the most papers first (ties keep topVenues order),
  // then arXiv and Upcoming at the end, right before All
  const venues = topVenues
    .filter((v) => venueCounts[v])
    .sort((a, b) => (venueCounts[b] - venueCounts[a]) || (topVenues.indexOf(a) - topVenues.indexOf(b)))
    .concat(['arXiv', 'Upcoming'].filter((v) => venueCounts[v]));

  const topicCounts = {};
  cards.forEach((card) => {
    (card.dataset.topics || '').split(/\s+/).filter(Boolean).forEach((t) => {
      topicCounts[t] = (topicCounts[t] || 0) + 1;
    });
  });

  // Topics in the order listed in PUBLICATION_TOPICS
  const topics = PUBLICATION_TOPICS.filter(([key]) => topicCounts[key]);

  // Topic and venue filters
  const filters = document.createElement('div');
  filters.className = 'publication-filters';
  filters.innerHTML = `
    <div class="filter-group">
      <span class="filter-label">Venue</span>
      <div class="topic-chips venue-chips" role="group" aria-label="Filter by venue">
        ${venues.map((v) =>
          `<button type="button" class="topic-chip" data-venue="${v}" aria-pressed="false">${v}<span class="filter-count">${venueCounts[v]}</span></button>`
        ).join('')}
        <button type="button" class="topic-chip active" data-venue="" aria-pressed="true">All<span class="filter-count">${cards.length}</span></button>
      </div>
    </div>
    <div class="filter-group">
      <span class="filter-label">Topic</span>
      <div class="topic-chips" role="group" aria-label="Filter by topic">
        ${topics.map(([key, label]) =>
          `<button type="button" class="topic-chip" data-topic="${key}" aria-pressed="false">${label}<span class="filter-count">${topicCounts[key]}</span></button>`
        ).join('')}
        <button type="button" class="topic-chip active" data-topic="" aria-pressed="true">All<span class="filter-count">${cards.length}</span></button>
      </div>
    </div>
    <div class="publication-results" aria-live="polite"></div>
  `;

  // Pagination controls
  const paginationContainer = document.createElement('div');
  paginationContainer.className = 'publications-pagination';
  paginationContainer.classList.add('section-pager');
  paginationContainer.innerHTML = `
    <div class="pagination-controls d-flex justify-content-center align-items-center gap-3 mb-4">
      <button class="btn btn-outline-primary pagination-btn" id="prev-btn" disabled>
        <i class="fas fa-chevron-left"></i> Previous
      </button>
      <span class="pagination-info">
        Page <span id="current-page">1</span> of <span id="total-pages">1</span>
      </span>
      <button class="btn btn-outline-primary pagination-btn" id="next-btn">
        Next <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    <div class="pagination-dots d-flex justify-content-center gap-2 mb-4"></div>
  `;

  const emptyState = document.createElement('p');
  emptyState.className = 'publication-empty';
  emptyState.textContent = 'No publications match these filters.';
  emptyState.hidden = true;

  row.parentNode.insertBefore(filters, row);
  row.parentNode.insertBefore(paginationContainer, row);
  enhancePager(paginationContainer, row);
  row.parentNode.insertBefore(emptyState, row.nextSibling);

  const results = filters.querySelector('.publication-results');
  const dots = paginationContainer.querySelector('.pagination-dots');
  const totalPages = () => Math.max(1, Math.ceil(matching.length / cardsPerPage));

  function showPage(page, scroll) {
    const total = totalPages();
    if (page < 1 || page > total) return;
    currentPage = page;

    const visible = new Set(matching.slice((page - 1) * cardsPerPage, page * cardsPerPage));
    cards.forEach((card) => {
      card.style.display = visible.has(card) ? '' : 'none';
    });

    paginationContainer.hidden = matching.length <= cardsPerPage;
    document.getElementById('current-page').textContent = page;
    document.getElementById('total-pages').textContent = total;
    document.getElementById('prev-btn').disabled = page === 1;
    document.getElementById('next-btn').disabled = page === total;
    dots.querySelectorAll('.pagination-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index + 1 === page);
    });

    if (scroll) {
      publicationsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const hasTopic = (card, topic) => !topic || (card.dataset.topics || '').split(/\s+/).includes(topic);
  const hasVenue = (card, venue) => !venue || card.dataset.venue === venue;

  function applyFilters() {
    matching = cards.filter((card) => hasTopic(card, activeTopic) && hasVenue(card, activeVenue));

    const total = totalPages();
    dots.innerHTML = Array.from({ length: total }, (_, i) =>
      `<button class="pagination-dot" data-page="${i + 1}" aria-label="Go to page ${i + 1}"></button>`
    ).join('');

    const filtered = activeTopic || activeVenue;
    results.textContent = filtered
      ? `${matching.length} of ${cards.length} publications`
      : '';
    emptyState.hidden = matching.length > 0;
    showPage(1, false);
  }

  // Event listeners
  document.getElementById('prev-btn').addEventListener('click', () => showPage(currentPage - 1, true));
  document.getElementById('next-btn').addEventListener('click', () => showPage(currentPage + 1, true));
  dots.addEventListener('click', (e) => {
    const dot = e.target.closest('.pagination-dot');
    if (dot) showPage(parseInt(dot.dataset.page, 10), true);
  });

  const syncChips = (attr, value) => {
    filters.querySelectorAll(`.topic-chip[data-${attr}]`).forEach((c) => {
      const on = c.dataset[attr] === value;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };

  filters.querySelectorAll('.topic-chip[data-topic]').forEach((chip) => {
    chip.addEventListener('click', () => {
      // One filter at a time: choosing a topic shows all venues
      activeTopic = chip.dataset.topic === activeTopic ? '' : chip.dataset.topic;
      activeVenue = '';
      syncChips('topic', activeTopic);
      syncChips('venue', activeVenue);
      applyFilters();
    });
  });

  filters.querySelectorAll('.topic-chip[data-venue]').forEach((chip) => {
    chip.addEventListener('click', () => {
      // One filter at a time: choosing a venue shows all topics
      activeVenue = chip.dataset.venue === activeVenue ? '' : chip.dataset.venue;
      activeTopic = '';
      syncChips('venue', activeVenue);
      syncChips('topic', activeTopic);
      applyFilters();
    });
  });

  applyFilters();
}

// News pagination functionality
function initializeNewsPagination() {
  const newsSection = document.querySelector('section#news');
  if (!newsSection) return;
  
  // Check if pagination already exists
  if (newsSection.querySelector('.news-pagination')) {
    return;
  }
  
  const row = newsSection.querySelector('.row');
  if (!row) return;
  
  // Get all news cards (divs with col-md-6 that contain cards)
  const cards = Array.from(row.querySelectorAll('.col-md-6'));
  
  if (cards.length === 0) return;
  
  const cardsPerPage = 4;
  const totalPages = Math.ceil(cards.length / cardsPerPage);
  let currentPage = 1;
  
  // Add data attribute to each card for pagination
  cards.forEach((card, index) => {
    card.setAttribute('data-page', Math.floor(index / cardsPerPage) + 1);
    if (index >= cardsPerPage) {
      card.style.display = 'none';
    }
  });
  
  // Create pagination controls
  const paginationContainer = document.createElement('div');
  paginationContainer.className = 'news-pagination';
  paginationContainer.classList.add('section-pager');
  paginationContainer.innerHTML = `
    <div class="pagination-controls d-flex justify-content-center align-items-center gap-3 mb-4">
      <button class="btn btn-outline-primary pagination-btn" id="news-prev-btn" disabled>
        <i class="fas fa-chevron-left"></i> Previous
      </button>
      <span class="pagination-info">
        Page <span id="news-current-page">1</span> of <span id="news-total-pages">${totalPages}</span>
      </span>
      <button class="btn btn-outline-primary pagination-btn" id="news-next-btn" ${totalPages === 1 ? 'disabled' : ''}>
        Next <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    <div class="pagination-dots d-flex justify-content-center gap-2 mb-4">
      ${Array.from({ length: totalPages }, (_, i) => 
        `<button class="pagination-dot ${i === 0 ? 'active' : ''}" data-page="${i + 1}" aria-label="Go to page ${i + 1}"></button>`
      ).join('')}
    </div>
  `;
  
  // Insert pagination before the row (at the top)
  row.parentNode.insertBefore(paginationContainer, row);
  enhancePager(paginationContainer, row);
  
  // Function to show a specific page
  function showPage(page) {
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    
    // Show/hide cards
    cards.forEach(card => {
      const cardPage = parseInt(card.getAttribute('data-page'));
      card.style.display = cardPage === page ? '' : 'none';
    });
    
    // Update pagination controls
    document.getElementById('news-current-page').textContent = page;
    document.getElementById('news-prev-btn').disabled = page === 1;
    document.getElementById('news-next-btn').disabled = page === totalPages;
    
    // Update dots
    paginationContainer.querySelectorAll('.pagination-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index + 1 === page);
    });
    
    // Scroll to top of news section
    newsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  // Event listeners
  document.getElementById('news-prev-btn').addEventListener('click', () => {
    showPage(currentPage - 1);
  });
  
  document.getElementById('news-next-btn').addEventListener('click', () => {
    showPage(currentPage + 1);
  });
  
  // Dot navigation
  paginationContainer.querySelectorAll('.pagination-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const page = parseInt(dot.getAttribute('data-page'));
      showPage(page);
    });
  });
}

// Demos pagination functionality
function initializeDemosPagination() {
  const demosSection = document.querySelector('section#demos');
  if (!demosSection) return;
  initializeDemoMedia(demosSection);
  
  // Check if pagination already exists
  if (demosSection.querySelector('.demos-pagination')) {
    return;
  }
  
  const row = demosSection.querySelector('.row');
  if (!row) return;
  
  // Get all demos cards (divs with col-md-6 that contain cards)
  const cards = Array.from(row.querySelectorAll('.col-md-6'));
  
  if (cards.length === 0) return;
  
  const cardsPerPage = 4;
  const totalPages = Math.ceil(cards.length / cardsPerPage);
  let currentPage = 1;
  
  // Add data attribute to each card for pagination
  cards.forEach((card, index) => {
    card.setAttribute('data-page', Math.floor(index / cardsPerPage) + 1);
    if (index >= cardsPerPage) {
      card.style.display = 'none';
    }
  });
  
  // Create pagination controls
  const paginationContainer = document.createElement('div');
  paginationContainer.className = 'demos-pagination';
  paginationContainer.classList.add('section-pager');
  paginationContainer.innerHTML = `
    <div class="pagination-controls d-flex justify-content-center align-items-center gap-3 mb-4">
      <button class="btn btn-outline-primary pagination-btn" id="demos-prev-btn" disabled>
        <i class="fas fa-chevron-left"></i> Previous
      </button>
      <span class="pagination-info">
        Page <span id="demos-current-page">1</span> of <span id="demos-total-pages">${totalPages}</span>
      </span>
      <button class="btn btn-outline-primary pagination-btn" id="demos-next-btn" ${totalPages === 1 ? 'disabled' : ''}>
        Next <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    <div class="pagination-dots d-flex justify-content-center gap-2 mb-4">
      ${Array.from({ length: totalPages }, (_, i) => 
        `<button class="pagination-dot ${i === 0 ? 'active' : ''}" data-page="${i + 1}" aria-label="Go to page ${i + 1}"></button>`
      ).join('')}
    </div>
  `;
  
  // Insert pagination before the row (at the top)
  row.parentNode.insertBefore(paginationContainer, row);
  enhancePager(paginationContainer, row);
  
  // Function to show a specific page
  function showPage(page) {
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    
    // Show/hide cards
    cards.forEach(card => {
      const cardPage = parseInt(card.getAttribute('data-page'));
      card.style.display = cardPage === page ? '' : 'none';
    });
    
    // Update pagination controls
    document.getElementById('demos-current-page').textContent = page;
    document.getElementById('demos-prev-btn').disabled = page === 1;
    document.getElementById('demos-next-btn').disabled = page === totalPages;
    
    // Update dots
    paginationContainer.querySelectorAll('.pagination-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index + 1 === page);
    });
    
    // Scroll to top of demos section
    demosSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  // Event listeners
  document.getElementById('demos-prev-btn').addEventListener('click', () => {
    showPage(currentPage - 1);
  });
  
  document.getElementById('demos-next-btn').addEventListener('click', () => {
    showPage(currentPage + 1);
  });
  
  // Dot navigation
  paginationContainer.querySelectorAll('.pagination-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const page = parseInt(dot.getAttribute('data-page'));
      showPage(page);
    });
  });
}

// Talks pagination functionality
function initializeTalksPagination() {
  const talksSection = document.querySelector('section#talks');
  if (!talksSection) return;
  
  // Check if pagination already exists
  if (talksSection.querySelector('.talks-pagination')) {
    return;
  }
  
  const row = talksSection.querySelector('.row');
  if (!row) return;
  
  // Get all talks cards (divs with col-md-6 that contain cards)
  const cards = Array.from(row.querySelectorAll('.col-md-6'));
  
  if (cards.length === 0) return;
  
  const cardsPerPage = 4;
  const totalPages = Math.ceil(cards.length / cardsPerPage);
  let currentPage = 1;
  
  // Add data attribute to each card for pagination
  cards.forEach((card, index) => {
    card.setAttribute('data-page', Math.floor(index / cardsPerPage) + 1);
    if (index >= cardsPerPage) {
      card.style.display = 'none';
    }
  });
  
  // Create pagination controls
  const paginationContainer = document.createElement('div');
  paginationContainer.className = 'talks-pagination';
  paginationContainer.classList.add('section-pager');
  paginationContainer.innerHTML = `
    <div class="pagination-controls d-flex justify-content-center align-items-center gap-3 mb-4">
      <button class="btn btn-outline-primary pagination-btn" id="talks-prev-btn" disabled>
        <i class="fas fa-chevron-left"></i> Previous
      </button>
      <span class="pagination-info">
        Page <span id="talks-current-page">1</span> of <span id="talks-total-pages">${totalPages}</span>
      </span>
      <button class="btn btn-outline-primary pagination-btn" id="talks-next-btn" ${totalPages === 1 ? 'disabled' : ''}>
        Next <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    <div class="pagination-dots d-flex justify-content-center gap-2 mb-4">
      ${Array.from({ length: totalPages }, (_, i) => 
        `<button class="pagination-dot ${i === 0 ? 'active' : ''}" data-page="${i + 1}" aria-label="Go to page ${i + 1}"></button>`
      ).join('')}
    </div>
  `;
  
  // Insert pagination before the row (at the top)
  row.parentNode.insertBefore(paginationContainer, row);
  enhancePager(paginationContainer, row);
  
  // Function to show a specific page
  function showPage(page) {
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    
    // Show/hide cards
    cards.forEach(card => {
      const cardPage = parseInt(card.getAttribute('data-page'));
      card.style.display = cardPage === page ? '' : 'none';
    });
    
    // Update pagination controls
    document.getElementById('talks-current-page').textContent = page;
    document.getElementById('talks-prev-btn').disabled = page === 1;
    document.getElementById('talks-next-btn').disabled = page === totalPages;
    
    // Update dots
    paginationContainer.querySelectorAll('.pagination-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index + 1 === page);
    });
    
    // Scroll to top of talks section
    talksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  // Event listeners
  document.getElementById('talks-prev-btn').addEventListener('click', () => {
    showPage(currentPage - 1);
  });
  
  document.getElementById('talks-next-btn').addEventListener('click', () => {
    showPage(currentPage + 1);
  });
  
  // Dot navigation
  paginationContainer.querySelectorAll('.pagination-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const page = parseInt(dot.getAttribute('data-page'));
      showPage(page);
    });
  });
}

// Team section pagination functionality (generic function for all team sections)
function initializeTeamSectionPagination(sectionId, prefix) {
  const teamSection = document.querySelector(`section#${sectionId}`);
  if (!teamSection) return;
  
  // Check if pagination already exists
  if (teamSection.querySelector(`.${prefix}-pagination`)) {
    return;
  }
  
  const row = teamSection.querySelector('.row');
  if (!row) return;
  
  // Get all team member cards (divs with col-md-6 that contain cards)
  const cards = Array.from(row.querySelectorAll('.col-md-6'));
  
  if (cards.length === 0) return;
  
  const cardsPerPage = 4;
  const totalPages = Math.ceil(cards.length / cardsPerPage);
  let currentPage = 1;
  
  // Add data attribute to each card for pagination
  cards.forEach((card, index) => {
    card.setAttribute('data-page', Math.floor(index / cardsPerPage) + 1);
    if (index >= cardsPerPage) {
      card.style.display = 'none';
    }
  });
  
  // Create pagination controls
  const paginationContainer = document.createElement('div');
  paginationContainer.className = `${prefix}-pagination`;
  paginationContainer.classList.add('section-pager');
  paginationContainer.innerHTML = `
    <div class="pagination-controls d-flex justify-content-center align-items-center gap-3 mb-4">
      <button class="btn btn-outline-primary pagination-btn" id="${prefix}-prev-btn" disabled>
        <i class="fas fa-chevron-left"></i> Previous
      </button>
      <span class="pagination-info">
        Page <span id="${prefix}-current-page">1</span> of <span id="${prefix}-total-pages">${totalPages}</span>
      </span>
      <button class="btn btn-outline-primary pagination-btn" id="${prefix}-next-btn" ${totalPages === 1 ? 'disabled' : ''}>
        Next <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    <div class="pagination-dots d-flex justify-content-center gap-2 mb-4">
      ${Array.from({ length: totalPages }, (_, i) => 
        `<button class="pagination-dot ${i === 0 ? 'active' : ''}" data-page="${i + 1}" aria-label="Go to page ${i + 1}"></button>`
      ).join('')}
    </div>
  `;
  
  // Insert pagination before the row (at the top)
  row.parentNode.insertBefore(paginationContainer, row);
  enhancePager(paginationContainer, row);
  
  // Function to show a specific page
  function showPage(page) {
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    
    // Show/hide cards
    cards.forEach(card => {
      const cardPage = parseInt(card.getAttribute('data-page'));
      card.style.display = cardPage === page ? '' : 'none';
    });
    
    // Update pagination controls
    document.getElementById(`${prefix}-current-page`).textContent = page;
    document.getElementById(`${prefix}-prev-btn`).disabled = page === 1;
    document.getElementById(`${prefix}-next-btn`).disabled = page === totalPages;
    
    // Update dots
    paginationContainer.querySelectorAll('.pagination-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index + 1 === page);
    });
    
    // Scroll to top of team section
    teamSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  // Event listeners
  document.getElementById(`${prefix}-prev-btn`).addEventListener('click', () => {
    showPage(currentPage - 1);
  });
  
  document.getElementById(`${prefix}-next-btn`).addEventListener('click', () => {
    showPage(currentPage + 1);
  });
  
  // Dot navigation
  paginationContainer.querySelectorAll('.pagination-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const page = parseInt(dot.getAttribute('data-page'));
      showPage(page);
    });
  });
}


// Demo thumbnails: click to open the video or photo large in a lightbox
function initializeDemoMedia(root) {
  root.querySelectorAll('.demo-thumb[data-lightbox]').forEach((thumb) => {
    if (thumb.dataset.init) return;
    thumb.dataset.init = '1';
    thumb.addEventListener('click', () => openLightbox(thumb));
  });
}

function openLightbox(thumb) {
  const kind = thumb.dataset.lightbox;
  const label = thumb.getAttribute('aria-label') || 'Media';

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', label);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lightbox-close';
  closeBtn.setAttribute('aria-label', 'Close');
  closeBtn.innerHTML = '<i class="fas fa-xmark"></i>';

  const content = document.createElement('div');
  content.className = 'lightbox-content';

  let objectUrl = null;
  if (kind === 'video') {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    if ('noReferrer' in thumb.dataset) {
      // X (Twitter) refuses its videos when the request names another site, so fetch without a referrer
      const loading = document.createElement('div');
      loading.className = 'lightbox-loading';
      loading.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Loading video…';
      content.appendChild(loading);
      fetch(thumb.dataset.src, { referrerPolicy: 'no-referrer' })
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); })
        .then((blob) => {
          if (!overlay.isConnected) return;
          objectUrl = URL.createObjectURL(blob);
          video.src = objectUrl;
          loading.replaceWith(video);
        })
        .catch(() => {
          loading.innerHTML = thumb.dataset.fallback
            ? '<a href="' + thumb.dataset.fallback + '" target="_blank" rel="noopener">Watch on X</a>'
            : 'Video unavailable';
        });
    } else {
      video.src = thumb.dataset.src;
      content.appendChild(video);
    }
  } else if (kind === 'youtube') {
    const iframe = document.createElement('iframe');
    iframe.className = 'lightbox-frame';
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + thumb.dataset.id + '?autoplay=1&rel=0';
    iframe.title = label;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    content.appendChild(iframe);
  } else if (kind === 'image') {
    const img = document.createElement('img');
    img.src = thumb.dataset.src;
    img.alt = label.replace(/^View photo: /, '');
    content.appendChild(img);
  }

  overlay.appendChild(closeBtn);
  overlay.appendChild(content);
  document.body.appendChild(overlay);
  document.body.classList.add('lightbox-open');
  requestAnimationFrame(() => overlay.classList.add('open'));
  closeBtn.focus();

  const close = () => {
    document.removeEventListener('keydown', onKey);
    overlay.classList.remove('open');
    document.body.classList.remove('lightbox-open');
    const v = overlay.querySelector('video');
    if (v) v.pause();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    setTimeout(() => overlay.remove(), 200);
    thumb.focus();
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target === content) close(); });
}

// Footer year stays current
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Every pager also gets a copy below its list, and the accent line under the
// heading grows with the current page (page 1 of 4 = a quarter of the width)
function enhancePager(pager, row) {
  const section = pager.closest('.section');
  if (!section || pager.dataset.enhanced) return;
  pager.dataset.enhanced = '1';

  const [topPrev, topNext] = pager.querySelectorAll('.pagination-btn');
  const info = pager.querySelector('.pagination-info');
  if (!topPrev || !topNext || !info) return;

  const bottom = document.createElement('div');
  bottom.className = 'section-pager-bottom';
  bottom.innerHTML = `
    <button type="button" class="pager-link" data-dir="prev"><i class="fas fa-chevron-left" aria-hidden="true"></i> Previous</button>
    <span class="pager-status"></span>
    <button type="button" class="pager-link" data-dir="next">Next <i class="fas fa-chevron-right" aria-hidden="true"></i></button>
  `;
  row.parentNode.insertBefore(bottom, row.nextSibling);

  const bottomPrev = bottom.querySelector('[data-dir="prev"]');
  const bottomNext = bottom.querySelector('[data-dir="next"]');
  const status = bottom.querySelector('.pager-status');
  bottomPrev.addEventListener('click', () => topPrev.click());
  bottomNext.addEventListener('click', () => topNext.click());

  section.classList.add('is-paged');

  const sync = () => {
    const m = info.textContent.match(/(\d+)\s*of\s*(\d+)/);
    const page = m ? parseInt(m[1], 10) : 1;
    const total = m ? parseInt(m[2], 10) : 1;
    const single = pager.hidden || total <= 1;
    section.style.setProperty('--pager-progress', single ? 1 : page / total);
    bottom.hidden = single;
    status.textContent = `${page} / ${total}`;
    bottomPrev.disabled = topPrev.disabled;
    bottomNext.disabled = topNext.disabled;
  };

  new MutationObserver(sync).observe(pager, { subtree: true, childList: true, characterData: true, attributes: true });
  sync();
}
