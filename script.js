// Global Variables
let currentLightboxIndex = 0;
const galleryImages = [
    'images/photo1.jpg',
    'images/photo2.jpg',
    'images/photo3.jpg',
    'images/photo4.jpg',
    'images/photo5.jpg',
    'images/photo6.jpg'
];

let isPlaying = false;
let wishesData = [];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loading').classList.add('hidden');
    }, 2000);

    // Initialize components
    initializeNavigation();
    initializeCountdown();
    initializeMusicToggle();
    initializeRSVPForm();
    loadWishes();
    initializeScrollAnimations();
}

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Handle scroll-based navigation highlighting
    window.addEventListener('scroll', updateActiveNavigation);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && 
            window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Countdown Timer
function initializeCountdown() {
    // Set wedding date (October 15, 2024)
    const weddingDate = new Date('2024-10-15T08:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = weddingDate - now;
        
        if (timeLeft > 0) {
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = days;
            document.getElementById('hours').textContent = hours;
            document.getElementById('minutes').textContent = minutes;
            document.getElementById('seconds').textContent = seconds;
        } else {
            // Wedding day has passed
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Music Toggle
function initializeMusicToggle() {
    const musicToggle = document.getElementById('music-toggle');
    const backgroundMusic = document.getElementById('background-music');
    
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            backgroundMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
            isPlaying = false;
        } else {
            // Try to play music (user interaction required)
            backgroundMusic.play().then(() => {
                musicToggle.classList.add('playing');
                musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
                isPlaying = true;
            }).catch(error => {
                console.log('Audio play failed:', error);
                alert('Tidak dapat memutar musik. Browser memerlukan interaksi pengguna terlebih dahulu.');
            });
        }
    });
}

// RSVP Form
function initializeRSVPForm() {
    const form = document.getElementById('rsvp-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const rsvpData = {
            name: formData.get('name'),
            attendance: formData.get('attendance'),
            guests: formData.get('guests'),
            wishes: formData.get('wishes'),
            timestamp: new Date().toISOString()
        };
        
        // Save RSVP data (in a real app, this would be sent to a server)
        saveRSVP(rsvpData);
        
        // Show success message
        showNotification('Terima kasih! RSVP Anda telah diterima.', 'success');
        
        // Reset form
        form.reset();
        
        // Add wish to the wishes list if provided
        if (rsvpData.wishes.trim() !== '') {
            addWishToList(rsvpData);
        }
    });
}

function saveRSVP(data) {
    // In a real application, this would send data to a server
    // For demo purposes, we'll save to localStorage
    let rsvpList = JSON.parse(localStorage.getItem('rsvpList') || '[]');
    rsvpList.push(data);
    localStorage.setItem('rsvpList', JSON.stringify(rsvpList));
}

function addWishToList(data) {
    const wishItem = {
        name: data.name,
        wish: data.wishes,
        date: new Date().toLocaleDateString('id-ID')
    };
    
    wishesData.unshift(wishItem); // Add to beginning of array
    renderWishes();
}

// Wishes Management
function loadWishes() {
    // Load sample wishes (in a real app, this would come from a server)
    wishesData = [
        {
            name: 'Sarah & Ahmad',
            wish: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang bahagia dan selalu dalam lindungan Allah SWT.',
            date: '5 Agustus 2024'
        },
        {
            name: 'Keluarga Budi',
            wish: 'Barakallahu laka wa baraka alaika wa jama\'a bainakuma fi khair. Semoga pernikahan kalian diberkahi Allah.',
            date: '4 Agustus 2024'
        },
        {
            name: 'Teman Kuliah',
            wish: 'Selamat untuk Bella dan Deni! Semoga menjadi pasangan yang saling melengkapi dan bahagia selamanya.',
            date: '3 Agustus 2024'
        }
    ];
    
    renderWishes();
}

function renderWishes() {
    const wishesList = document.getElementById('wishes-list');
    
    if (wishesData.length === 0) {
        wishesList.innerHTML = '<p style="text-align: center; color: #666;">Belum ada ucapan. Jadilah yang pertama!</p>';
        return;
    }
    
    wishesList.innerHTML = wishesData.map(wish => `
        <div class="wish-item">
            <div class="wish-name">${wish.name}</div>
            <div class="wish-text">${wish.wish}</div>
            <div class="wish-date">${wish.date}</div>
        </div>
    `).join('');
}

// Gallery and Lightbox
function openLightbox(index) {
    currentLightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    lightboxImg.src = galleryImages[index];
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

function changeLightboxImage(direction) {
    currentLightboxIndex += direction;
    
    if (currentLightboxIndex >= galleryImages.length) {
        currentLightboxIndex = 0;
    } else if (currentLightboxIndex < 0) {
        currentLightboxIndex = galleryImages.length - 1;
    }
    
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = galleryImages[currentLightboxIndex];
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    
    if (lightbox.classList.contains('show')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            changeLightboxImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeLightboxImage(1);
        }
    }
});

// Map Functions
function openMap(eventType) {
    let mapUrl = '';
    
    if (eventType === 'akad') {
        // Masjid location (example coordinates)
        mapUrl = 'https://www.google.com/maps/search/Masjid+Jami+Al-Hidayah+Jakarta+Selatan';
    } else if (eventType === 'resepsi') {
        // Reception venue location (example coordinates)
        mapUrl = 'https://www.google.com/maps/search/Gedung+Permata+Jakarta+Pusat';
    }
    
    window.open(mapUrl, '_blank');
}

// Copy to Clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Nomor rekening berhasil disalin!', 'success');
    }).catch(err => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Nomor rekening berhasil disalin!', 'success');
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animation
    document.querySelectorAll('.event-card, .gallery-item, .gift-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Smooth scroll for all internal links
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

// Add CSS animations for notifications
const notificationStyles = document.createElement('style');
notificationStyles.innerHTML = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// Handle window resize for responsive adjustments
window.addEventListener('resize', function() {
    // Update gallery grid if needed
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.style.height = item.offsetWidth + 'px';
    });
});

// Initialize AOS (Animate On Scroll) when available
window.addEventListener('load', function() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
});
