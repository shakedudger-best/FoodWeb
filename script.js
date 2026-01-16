// Product Data - מוצרי פסטה בעבודת יד
const products = [
    {
        id: 1,
        name: "ארנצ'ריני ריקוטה ואפונה",
        category: "arancini",
        price: 12,
        description: "כדורי אורז איטלקיים בעבודת יד ממולאים בריקוטה ואפונה טרייה, מטוגנים בזהב",
        image: "IMG_7047.JPEG",
        featured: true
    },
    {
        id: 2,
        name: "ארנצ'ריני בשר",
        category: "arancini",
        price: 14,
        description: "כדורי אורז ממולאים ברוגו בשר עשיר, מטוגנים עד הזהב",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
        featured: true
    },
    {
        id: 3,
        name: "רביולי ריקוטה ותרד",
        category: "ravioli",
        price: 45,
        description: "רביולי טרי בעבודת יד ממולא ריקוטה ותרד, מגיע עם רוטב עגבניות ביתי",
        image: "https://images.unsplash.com/photo-1595865749889-b37a43c4eba4?w=400",
        featured: true
    },
    {
        id: 4,
        name: "רביולי בשר",
        category: "ravioli",
        price: 48,
        description: "רביולי ממולא בשר טחון איכותי עם תבלינים, מוגש עם רוטב רוזה",
        image: "./IMG_7047.jpeg",
        featured: false
    },
    {
        id: 5,
        name: "רביולי דלעת",
        category: "ravioli",
        price: 46,
        description: "רביולי ממולא דלעת קלויה וקרמי עם חמאה עגה מרווה",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
        featured: false
    },
    {
        id: 6,
        name: "פסטה טרייה - טגליאטלה",
        category: "pasta",
        price: 38,
        description: "פסטה טרייה בעבודת יד בצורת טגליאטלה רחבה, מושלמת לרטבים קרמיים",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
        featured: true
    },
    {
        id: 7,
        name: "פסטה טרייה - פטוצ'יני",
        category: "pasta",
        price: 38,
        description: "פסטה טרייה בעבודת יד בסגנון פטוצ'יני, מעולה עם רוטב קרבנארה",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400",
        featured: false
    },
    {
        id: 8,
        name: "פסטה טרייה - גנוקי",
        category: "pasta",
        price: 42,
        description: "גנוקי טרי בעבודת יד - כיסונים איטלקיים פריכים, מושלם לרטבים עשירים",
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d1?w=400",
        featured: false
    },
    {
        id: 9,
        name: "רוטב עגבניות ביתי",
        category: "sauce",
        price: 28,
        description: "רוטב עגבניות אותנטי מבושל לאט, עם בזיליקום ושמן זית איכותי",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400",
        featured: false
    },
    {
        id: 10,
        name: "רוטב רוזה",
        category: "sauce",
        price: 32,
        description: "רוטב רוזה קרמי עשיר משילוב עגבניות ושמנת, מושלם לפסטה",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400",
        featured: false
    },
    {
        id: 11,
        name: "רוטב בולונז",
        category: "sauce",
        price: 45,
        description: "רוגו בשר עשיר מבושל שעות, עם יין אדום ותבלינים איטלקיים",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400",
        featured: false
    },
    {
        id: 12,
        name: "מגוון ארנצ'ריני - 12 יחידות",
        category: "arancini",
        price: 130,
        description: "מגוון ארנצ'ריני בעבודת יד - 12 יחידות במילויים שונים",
        image: "https://images.unsplash.com/photo-1613279966257-d7e1dd4fce51?w=400",
        featured: false
    }
];

// Portfolio Data - מנות מהפורטפוליו
const portfolioItems = [
    {
        id: 1,
        name: "פסטה קרבנארה קלאסית",
        description: "פסטה קרבנארה מסורתית עם גוואנצ'לה, ביצים וגבינת פקורינו",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600"
    },
    {
        id: 2,
        name: "ריזוטו פונגי",
        description: "ריזוטו קרמי עם פטריות פורצ'יני ושום, מגודר עם פרמזן",
        image: "https://images.unsplash.com/photo-1595865749889-b37a43c4eba4?w=600"
    },
    {
        id: 3,
        name: "לזניה ביתית",
        description: "לזניה בעבודת יד עם רוטב בשר עשיר, בצל וגבינת מוצרלה",
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600"
    },
    {
        id: 4,
        name: "אוסובוקו",
        description: "אוסובוקו מילנזית עם ירקות שורש וריזוטו זעפרן",
        image: "https://images.unsplash.com/photo-1551892581-3dcf1c17e59d?w=600"
    },
    {
        id: 5,
        name: "טיראמיסו",
        description: "טיראמיסו מסורתי עם מסקפונה, קפה ואבקת קקאו",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600"
    },
    {
        id: 6,
        name: "פנצ'טה עם ירקות",
        description: "פנצ'טה איטלקית עם ירקות קלויים ותבלינים טריים",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600"
    },
    {
        id: 7,
        name: "גנוקי עם רוטב עגבניות",
        description: "גנוקי טרי בעבודת יד עם רוטב עגבניות ביתי ובזיליקום",
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d1?w=600"
    },
    {
        id: 8,
        name: "פסטה אלפרדו",
        description: "פסטה עם רוטב אלפרדו קרמי עשיר עם פרמזן ופלפל שחור",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600"
    }
];

// Videos Data - סרטוני בישול
const videos = [
    {
        id: 1,
        title: "איך מכינים ארנצ'ריני",
        description: "סרטון הדרכה להכנת ארנצ'ריני מושלמים בעבודת יד",
        thumbnail: "https://images.unsplash.com/photo-1613279966257-d7e1dd4fce51?w=600",
        youtubeId: "dQw4w9WgXcQ" // Replace with your actual YouTube video ID
    },
    {
        id: 2,
        title: "הכנת רביולי טרי",
        description: "תהליך הכנת רביולי טרי בעבודת יד מקצועית",
        thumbnail: "https://images.unsplash.com/photo-1595865749889-b37a43c4eba4?w=600",
        youtubeId: "dQw4w9WgXcQ" // Replace with your actual YouTube video ID
    },
    {
        id: 3,
        title: "פסטה טרייה בעבודת יד",
        description: "איך להכין פסטה טרייה מושלמת בבית",
        thumbnail: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600",
        youtubeId: "dQw4w9WgXcQ" // Replace with your actual YouTube video ID
    },
    {
        id: 4,
        title: "רוטב בולונז מסורתי",
        description: "בישול רוגו בשר איטלקי אותנטי",
        thumbnail: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600",
        youtubeId: "dQw4w9WgXcQ" // Replace with your actual YouTube video ID
    }
];

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Format price in Israeli Shekels
function formatPrice(price) {
    return `₪${price.toLocaleString('he-IL')}`;
}

// Create product card HTML
function createProductCard(product) {
    const categoryLabels = {
        arancini: 'ארנצ\'ריני',
        ravioli: 'רביולי',
        pasta: 'פסטה טרייה',
        sauce: 'רוטב ביתי'
    };

    return `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}" class="product-image" 
                 onerror="this.src='https://via.placeholder.com/400x220/D67E3B/FFFFFF?text=${encodeURIComponent(product.name)}'">
            <div class="product-info">
                <span class="product-category">${categoryLabels[product.category]}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${formatPrice(product.price)}</div>
            </div>
        </div>
    `;
}

// Create portfolio item HTML
function createPortfolioItem(item) {
    return `
        <div class="portfolio-item">
            <img src="${item.image}" alt="${item.name}" class="portfolio-image"
                 onerror="this.src='https://via.placeholder.com/600x400/D67E3B/FFFFFF?text=${encodeURIComponent(item.name)}'">
            <div class="portfolio-info">
                <h3 class="portfolio-name">${item.name}</h3>
                <p class="portfolio-description">${item.description}</p>
            </div>
        </div>
    `;
}

// Create video item HTML
function createVideoItem(video) {
    return `
        <div class="video-item">
            <div class="video-wrapper" data-video-id="${video.youtubeId}">
                <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail"
                     onerror="this.src='https://via.placeholder.com/600x337/D67E3B/FFFFFF?text=${encodeURIComponent(video.title)}'">
                <div class="video-play-button">▶</div>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-description">${video.description}</p>
            </div>
        </div>
    `;
}

// Display products
function displayProducts(productsToShow, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
}

// Filter products by category
function filterProducts(category) {
    const filtered = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    displayProducts(filtered, 'productsGrid');
}

// Display featured products
function displayFeaturedProducts() {
    const featured = products.filter(product => product.featured);
    displayProducts(featured, 'featuredProducts');
}

// Display portfolio items
function displayPortfolio() {
    const container = document.getElementById('portfolioGrid');
    if (!container) return;
    
    container.innerHTML = portfolioItems.map(item => createPortfolioItem(item)).join('');
}

// Display videos
function displayVideos() {
    const container = document.getElementById('videosGrid');
    if (!container) return;
    
    container.innerHTML = videos.map(video => createVideoItem(video)).join('');
    
    // Add click handlers for video thumbnails
    container.querySelectorAll('.video-wrapper').forEach(wrapper => {
        wrapper.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video-id');
            if (videoId) {
                const iframe = document.createElement('iframe');
                iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
                iframe.allowFullscreen = true;
                iframe.frameBorder = '0';
                this.innerHTML = '';
                this.appendChild(iframe);
            }
        });
    });
}

// Filter button event listeners
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Filter products
        const category = button.getAttribute('data-category');
        filterProducts(category);
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Simple validation
        if (!data.name || !data.email || !data.subject || !data.message) {
            alert('אנא מלאו את כל השדות המסומנים ב-*');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('אנא הכניסו כתובת אימייל תקינה');
            return;
        }
        
        // Simulate form submission
        console.log('פרטי הטופס:', data);
        
        // Show success message
        alert('תודה! ההודעה נשלחה בהצלחה. ניצור עמכם קשר בהקדם.');
        
        // Reset form
        contactForm.reset();
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Display all products
    displayProducts(products, 'productsGrid');
    
    // Display featured products
    displayFeaturedProducts();
    
    // Display portfolio
    displayPortfolio();
    
    // Display videos
    displayVideos();
    
    // Add fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Add header shadow on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 15px rgba(214, 126, 59, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(214, 126, 59, 0.1)';
    }
    
    lastScroll = currentScroll;
});
