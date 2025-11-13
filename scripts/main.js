// Complete Event data array - THE SINGLE SOURCE OF TRUTH
const events = [
    // --- Day 1: Nov 20, 2025 ---
    {
        title: "Opening Keynote: The Future of AI",
        type: "Keynote",
        date: "2025-11-20T09:00:00",
        description: "Join industry visionary Dr. Evelyn Reed as she unveils the next decade of AI innovation.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=200&fit=crop"
    },
    {
        title: "Advanced JavaScript Workshop",
        type: "Workshop",
        date: "2025-11-20T10:30:00",
        description: "A 3-hour, hands-on deep-dive into asynchronous JavaScript, Promises, and modern ES6+ features.",
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop"
    },
    {
        title: "Cybersecurity in the Cloud Era",
        type: "Talk",
        date: "2025-11-20T11:00:00",
        description: "Explore the evolving landscape of cloud security threats and proactive defense strategies.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop"
    },
    {
        title: "Introduction to Quantum Computing",
        type: "Talk",
        date: "2025-11-20T14:00:00",
        description: "A beginner-friendly overview of quantum mechanics and its potential to revolutionize computing.",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop"
    },
    {
        title: "Networking Mixer & Welcome Reception",
        type: "Social",
        date: "2025-11-20T17:00:00",
        description: "Connect with fellow attendees, speakers, and sponsors over drinks and appetizers.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=200&fit=crop"
    },

    // --- Day 2: Nov 21, 2025 ---
    {
        title: "The Ethics of Machine Learning",
        type: "Talk",
        date: "2025-11-21T09:30:00",
        description: "A critical discussion on the societal impact and ethical responsibilities in ML development.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop"
    },
    {
        title: "Building Scalable Web Apps with Microservices",
        type: "Talk",
        date: "2025-11-21T10:30:00",
        description: "Learn the principles of microservices from lead engineers at a top tech company.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop"
    },
    {
        title: "Mastering React Performance",
        type: "Workshop",
        date: "2025-11-21T13:00:00",
        description: "Optimize your React applications by learning memoization, code splitting, and bundle analysis.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop"
    },
    {
        title: "The Psychology of User Experience (UX)",
        type: "Talk",
        date: "2025-11-21T14:00:00",
        description: "Understand the cognitive biases and psychological principles that drive effective UX design.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop"
    },
    {
        title: "Panel: The Future of Remote Work in Tech",
        type: "Panel",
        date: "2025-11-21T16:00:00",
        description: "Industry leaders discuss the challenges, tools, and culture of building successful remote-first teams.",
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=200&fit=crop"
    },

    // --- Day 3: Nov 22, 2025 ---
    {
        title: "UI/UX Design Fundamentals for Developers",
        type: "Workshop",
        date: "2025-11-22T09:00:00",
        description: "A practical workshop on visual hierarchy, color theory, and typography that every developer should know.",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=200&fit=crop"
    },
    {
        title: "From Monolith to Serverless",
        type: "Talk",
        date: "2025-11-22T10:00:00",
        description: "A case study on migrating a large-scale legacy application to a modern serverless architecture.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop"
    },
    {
        title: "State of Web Assembly in 2025",
        type: "Talk",
        date: "2025-11-22T11:30:00",
        description: "Discover how WebAssembly is enabling near-native performance for web applications.",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=200&fit=crop"
    },
    {
        title: "Data Visualization with D3.js",
        type: "Workshop",
        date: "2025-11-22T13:30:00",
        description: "Learn to create stunning, interactive data visualizations for the web from scratch.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop"
    },
    {
        title: "Closing Panel: Ask Me Anything with Speakers",
        type: "Panel",
        date: "2025-11-22T16:00:00",
        description: "An open Q&A session with a panel of the conference's top speakers. No topic is off-limits!",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=200&fit=crop"
    },

    // --- Bonus Events ---
    {
        title: "Pre-Conference Hackathon",
        type: "Social",
        date: "2025-11-19T09:00:00",
        description: "A 24-hour coding challenge with prizes for the most innovative projects. Kicks off before the main event.",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=200&fit=crop"
    },
    {
        title: "API Design Best Practices",
        type: "Talk",
        date: "2025-11-21T15:00:00",
        description: "Learn how to design, document, and maintain clean, consistent, and easy-to-use RESTful APIs.",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=200&fit=crop"
    },
    {
        title: "DevOps Culture and Tooling",
        type: "Talk",
        date: "2025-11-20T15:30:00",
        description: "An introduction to the principles of DevOps and the tools that enable continuous integration and deployment.",
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=200&fit=crop"
    },
    {
        title: "Mobile-First Design in Practice",
        type: "Workshop",
        date: "2025-11-20T13:00:00",
        description: "A hands-on session focusing on practical techniques for designing and building mobile-first responsive websites.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop"
    },
    {
        title: "Closing Ceremony & Awards",
        type: "Social",
        date: "2025-11-22T17:30:00",
        description: "Join us as we celebrate the best of the conference and announce the hackathon winners.",
        image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&h=200&fit=crop"
    }
];

// State management
let currentFilter = 'all';
let currentSearch = '';
let filteredEvents = [...events];

// DOM Elements
const eventsContainer = document.getElementById('events-container');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');

// Function to format date
function formatEventDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

// Function to calculate countdown
function getCountdown(targetDate) {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const difference = target - now;

    if (difference < 0) {
        return { ended: true, text: "Event has ended" };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Check if event is within 1 hour
    const isLive = difference < 60 * 60 * 1000;

    return {
        ended: false,
        isLive,
        text: isLive 
            ? `Live in ${minutes}m ${seconds}s` 
            : `${days}d ${hours}h ${minutes}m ${seconds}s`
    };
}

// Function to highlight search terms
function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// Function to generate Google Calendar link
function generateCalendarLink(event) {
    const startTime = new Date(event.date).toISOString().replace(/-|:|\.\d+/g, '');
    const endTime = new Date(new Date(event.date).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/-|:|\.\d+/g, '');
    
    const details = [
        'action=TEMPLATE',
        `text=${encodeURIComponent(event.title)}`,
        `dates=${startTime}/${endTime}`,
        `details=${encodeURIComponent(event.description)}`,
        'location=Tech Conference 2025',
        'sprop=name:TechCon2025'
    ].join('&');

    return `https://calendar.google.com/calendar/render?${details}`;
}

// Function to create event card HTML
function createEventCard(event, searchTerm = '') {
    const countdown = getCountdown(event.date);
    const highlightedTitle = highlightText(event.title, searchTerm);
    const highlightedDescription = highlightText(event.description, searchTerm);

    return `
        <div class="event-card" data-type="${event.type.toLowerCase()}" data-date="${event.date}">
            <img class="event-image" src="${event.image}" alt="${event.title}" loading="lazy">
            <div class="event-header">
                <span class="event-type">${event.type}</span>
            </div>
            <h3 class="event-title">${highlightedTitle}</h3>
            <p class="event-date">${formatEventDate(event.date)}</p>
            <div class="event-countdown ${countdown.ended ? 'ended' : ''} ${countdown.isLive ? 'live' : ''}">
                ${countdown.ended ? 'Event has ended' : countdown.text}
            </div>
            <p class="event-description">${highlightedDescription}</p>
            <div class="event-actions">
                <button class="calendar-btn" onclick="window.open('${generateCalendarLink(event)}', '_blank')">
                    📅 Add to Calendar
                </button>
            </div>
        </div>
    `;
}

// Function to filter events
function filterEvents() {
    filteredEvents = events.filter(event => {
        const matchesFilter = currentFilter === 'all' || event.type === currentFilter;
        const matchesSearch = !currentSearch || 
            event.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
            event.description.toLowerCase().includes(currentSearch.toLowerCase());
        
        return matchesFilter && matchesSearch;
    });
}

// Function to update results announcement for screen readers
function announceResults(count) {
    const announcement = document.getElementById('results-announcement') || createResultsAnnouncement();
    announcement.textContent = `${count} events found`;
    
    // Force screen reader to read the announcement
    setTimeout(() => {
        announcement.textContent = '';
    }, 100);
}

function createResultsAnnouncement() {
    const announcement = document.createElement('div');
    announcement.id = 'results-announcement';
    announcement.className = 'sr-only';
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    document.body.appendChild(announcement);
    return announcement;
}

// Function to render events with animation
async function renderEvents() {
    const currentCards = eventsContainer.children;
    
    // Remove old cards with animation
    for (let card of currentCards) {
        card.classList.add('removing');
    }
    
    // Wait for fade out animation
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Clear container and add new cards
    eventsContainer.innerHTML = '';
    
    filteredEvents.forEach(event => {
        const cardHTML = createEventCard(event, currentSearch);
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = cardHTML;
        const card = tempDiv.firstElementChild;
        
        card.classList.add('adding');
        eventsContainer.appendChild(card);
        
        // Trigger animation
        setTimeout(() => card.classList.remove('adding'), 10);
    });

    // Announce results for screen readers
    announceResults(filteredEvents.length);
}

// Function to initialize event filters
function initFilters() {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update filter and re-render
            currentFilter = button.dataset.filter;
            filterEvents();
            renderEvents();
        });

        // Keyboard accessibility
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
    });
}

// Function to initialize search
function initSearch() {
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        
        searchTimeout = setTimeout(() => {
            currentSearch = e.target.value.trim();
            filterEvents();
            renderEvents();
        }, 300);
    });

    // Keyboard accessibility
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            currentSearch = '';
            filterEvents();
            renderEvents();
        }
    });
}

// Dark/Light mode functionality with persistence
function initThemeToggle() {
    // Get saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️ Light Mode';
    }
    
    // Theme toggle handler
    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            themeToggle.textContent = '🌙 Dark Mode';
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.textContent = '☀️ Light Mode';
            localStorage.setItem('theme', 'dark');
        }
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                document.documentElement.setAttribute('data-theme', 'dark');
                themeToggle.textContent = '☀️ Light Mode';
            } else {
                document.documentElement.removeAttribute('data-theme');
                themeToggle.textContent = '🌙 Dark Mode';
            }
        }
    });
}

// Function to initialize countdown timers
function initCountdownTimers() {
    setInterval(() => {
        const countdownElements = document.querySelectorAll('.event-countdown:not(.ended)');
        
        countdownElements.forEach(element => {
            const card = element.closest('.event-card');
            const eventDate = card.dataset.date;
            const countdown = getCountdown(eventDate);
            
            if (countdown.ended) {
                element.textContent = 'Event has ended';
                element.className = 'event-countdown ended';
            } else {
                element.textContent = countdown.text;
                element.classList.toggle('live', countdown.isLive);
            }
        });
    }, 1000);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createResultsAnnouncement();
    filterEvents();
    renderEvents();
    initFilters();
    initSearch();
    initThemeToggle();
    initCountdownTimers();
});

// Service Worker Registration for PWA (Level 10)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered: ', registration))
            .catch(registrationError => console.log('SW registration failed: ', registrationError));
    });
}