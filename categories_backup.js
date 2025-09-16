// File removed as per user request
// Categories page functionality
const destinationsData = {
    adventure: [
        {
            id: 1,
            name: "Mount Everest Base Camp",
            country: "Nepal",
            price: "$2,500",
            image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop&crop=center",
            description: "Trek to the base of the world's highest mountain",
            highlights: ["High-altitude trekking", "Sherpa culture", "Stunning mountain views"],
            duration: "14 days"
        },
        {
            id: 2,
            name: "Patagonia",
            country: "Argentina/Chile",
            price: "$3,200",
            image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=300&fit=crop&crop=center",
            description: "Explore the wild landscapes of South America",
            highlights: ["Glacier hiking", "Wildlife spotting", "Remote wilderness"],
            duration: "10 days"
        },
        {
            id: 3,
            name: "Grand Canyon",
            country: "USA",
            price: "$1,800",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "Hike through one of the world's natural wonders",
            highlights: ["Canyon hiking", "River rafting", "Desert landscapes"],
            duration: "7 days"
        },
        {
            id: 4,
            name: "Swiss Alps",
            country: "Switzerland",
            price: "$2,800",
            image: "https://images.unsplash.com/photo-1464822759844-d150baec1a8b?w=400&h=300&fit=crop&crop=center",
            description: "Mountain adventures in the heart of Europe",
            highlights: ["Alpine hiking", "Skiing", "Mountain villages"],
            duration: "8 days"
        }
    ],
    city: [
        {
            id: 5,
            name: "Tokyo",
            country: "Japan",
            price: "$2,200",
            image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop&crop=center",
            description: "Experience the vibrant culture of modern Japan",
            highlights: ["Temples & shrines", "Modern architecture", "Street food"],
            duration: "6 days"
        },
        {
            id: 6,
            name: "New York City",
            country: "USA",
            price: "$2,500",
            image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop&crop=center",
            description: "The city that never sleeps",
            highlights: ["Broadway shows", "Museums", "Central Park"],
            duration: "5 days"
        },
        {
            id: 7,
            name: "London",
            country: "UK",
            price: "$2,300",
            image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop&crop=center",
            description: "Rich history meets modern culture",
            highlights: ["Royal palaces", "West End shows", "Historic sites"],
            duration: "6 days"
        },
        {
            id: 8,
            name: "Dubai",
            country: "UAE",
            price: "$2,800",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop&crop=center",
            description: "Luxury and innovation in the desert",
            highlights: ["Burj Khalifa", "Desert safari", "Shopping malls"],
            duration: "5 days"
        }
    ],
    beach: [
        {
            id: 9,
            name: "Maldives",
            country: "Maldives",
            price: "$3,500",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "Paradise islands with crystal clear waters",
            highlights: ["Overwater bungalows", "Snorkeling", "Sunset cruises"],
            duration: "7 days"
        },
        {
            id: 10,
            name: "Bora Bora",
            country: "French Polynesia",
            price: "$4,200",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "The ultimate tropical paradise",
            highlights: ["Lagoon activities", "Volcanic peaks", "Luxury resorts"],
            duration: "8 days"
        },
        {
            id: 11,
            name: "Santorini",
            country: "Greece",
            price: "$2,600",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "Stunning sunsets and white-washed buildings",
            highlights: ["Volcanic beaches", "Wine tasting", "Sunset views"],
            duration: "6 days"
        },
        {
            id: 12,
            name: "Bali",
            country: "Indonesia",
            price: "$1,800",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "Tropical paradise with rich culture",
            highlights: ["Temple visits", "Beach clubs", "Rice terraces"],
            duration: "8 days"
        }
    ],
    nature: [
        {
            id: 13,
            name: "Amazon Rainforest",
            country: "Brazil",
            price: "$2,400",
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop&crop=center",
            description: "Explore the world's largest rainforest",
            highlights: ["Wildlife spotting", "River cruises", "Indigenous culture"],
            duration: "9 days"
        },
        {
            id: 14,
            name: "Yellowstone National Park",
            country: "USA",
            price: "$1,900",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "America's first national park",
            highlights: ["Geysers", "Wildlife", "Hiking trails"],
            duration: "6 days"
        },
        {
            id: 15,
            name: "Serengeti National Park",
            country: "Tanzania",
            price: "$3,800",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "Witness the great migration",
            highlights: ["Safari drives", "Big five", "Migration season"],
            duration: "10 days"
        },
        {
            id: 16,
            name: "Banff National Park",
            country: "Canada",
            price: "$2,200",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
            description: "Mountain lakes and pristine wilderness",
            highlights: ["Lake Louise", "Wildlife", "Hiking"],
            duration: "7 days"
        }
    ]
};

// Get URL parameters to determine which category to show
function getCategoryFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('category') || 'all';
}

// Update page title and description based on category
function updatePageContent(category) {
    const categoryTitles = {
        all: "All Destinations",
        adventure: "Adventure Destinations",
        city: "City Destinations", 
        beach: "Beach Destinations",
        nature: "Nature Destinations"
    };

    const categoryDescriptions = {
        all: "Explore all our amazing destinations around the world",
        adventure: "Thrilling adventures and outdoor experiences",
        city: "Vibrant cities with rich culture and history",
        beach: "Paradise beaches and tropical getaways",
        nature: "Natural wonders and wildlife experiences"
    };

    document.getElementById('category-title').textContent = categoryTitles[category];
    document.getElementById('category-main-title').textContent = categoryTitles[category];
    document.getElementById('category-description').textContent = categoryDescriptions[category];
}

// Filter destinations based on category
function filterDestinations(category) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');

    // Update page content
    updatePageContent(category);

    // Get destinations to display
    let destinations = [];
    if (category === 'all') {
        destinations = [...destinationsData.adventure, ...destinationsData.city, ...destinationsData.beach, ...destinationsData.nature];
    } else {
        destinations = destinationsData[category] || [];
    }

    // Render destinations
    renderDestinations(destinations);
}

// Render destinations in the grid
function renderDestinations(destinations) {
    const container = document.getElementById('destinations-container');
    
    if (destinations.length === 0) {
        container.innerHTML = '<div class="no-destinations"><h3>No destinations found</h3><p>Try selecting a different category.</p></div>';
        return;
    }

    container.innerHTML = destinations.map(destination => `
        <div class="destination-card" data-category="${getDestinationCategory(destination.id)}">
            <div class="destination-image">
                <img src="${destination.image}" alt="${destination.name}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTAwQzIyNS4yMjkgMTAwIDI0NSAxMTkuNzcxIDI0NSAxNDVDMjQ1IDE3MC4yMjkgMjI1LjIyOSAxOTAgMjAwIDE5MEMxNzQuNzcxIDE5MCAxNTUgMTcwLjIyOSAxNTUgMTQ1QzE1NSAxMTkuNzcxIDE3NC43NzEgMTAwIDIwMCAxMDBaIiBmaWxsPSIjNjU2NzZGIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMjUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNjU2NzZGIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+Cjwvc3ZnPgo='">
                <div class="destination-overlay">
                    <div class="destination-price">${destination.price}</div>
                    <div class="destination-duration">${destination.duration}</div>
                </div>
            </div>
            <div class="destination-content">
                <h3>${destination.name}</h3>
                <p class="destination-country">${destination.country}</p>
                <p class="destination-description">${destination.description}</p>
                <div class="destination-highlights">
                    ${destination.highlights.map(highlight => `<span class="highlight-tag">${highlight}</span>`).join('')}
                </div>
                <button class="btn-primary destination-btn" onclick="openBookingModal('${destination.name}', '${destination.price}')">
                    Book Now
                </button>
            </div>
        </div>
    `).join('');
}

// Get category for a destination ID
function getDestinationCategory(id) {
    if (id <= 4) return 'adventure';
    if (id <= 8) return 'city';
    if (id <= 12) return 'beach';
    return 'nature';
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    const category = getCategoryFromURL();
    filterDestinations(category);
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle (reuse from main script)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));