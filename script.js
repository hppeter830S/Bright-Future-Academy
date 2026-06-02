/* ============================================
   SCHOOL PORTAL - JAVASCRIPT
   Vanilla JS - Interactive Features
   ============================================ */

// ============================================
// 1. MOBILE MENU TOGGLE
// ============================================

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// ============================================
// 2. ACTIVE NAVIGATION LINK
// ============================================

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

updateActiveNav();

// ============================================
// 3. CALENDAR FUNCTIONALITY
// ============================================

let currentDate = new Date();

const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const events = {
    '2024-06-15': 'Sports Day',
    '2024-06-20': 'School Closure',
    '2024-06-28': 'Science Field Trip',
    '2024-07-10': 'Parent-Teacher Conference',
    '2024-07-15': 'Summer Camp Begins'
};

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Update month display
    document.getElementById('currentMonth').textContent = 
        `${monthNames[month]} ${year}`;
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    const calendar = document.getElementById('calendar');
    calendar.innerHTML = '';
    
    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const header = document.createElement('div');
        header.textContent = day;
        header.style.fontWeight = '600';
        header.style.textAlign = 'center';
        header.style.padding = '0.5rem';
        calendar.appendChild(header);
    });
    
    // Add previous month's days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = document.createElement('div');
        day.textContent = daysInPrevMonth - i;
        day.classList.add('calendar-day', 'other-month');
        calendar.appendChild(day);
    }
    
    // Add current month's days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.textContent = day;
        dayEl.classList.add('calendar-day');
        
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        // Check if today
        const today = new Date();
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayEl.classList.add('today');
        }
        
        // Check if has event
        if (events[dateStr]) {
            dayEl.classList.add('has-event');
            dayEl.title = events[dateStr];
        }
        
        calendar.appendChild(dayEl);
    }
    
    // Add next month's days
    const totalCells = calendar.children.length - 7; // Subtract day headers
    const remainingCells = 42 - totalCells;
    for (let day = 1; day <= remainingCells; day++) {
        const dayEl = document.createElement('div');
        dayEl.textContent = day;
        dayEl.classList.add('calendar-day', 'other-month');
        calendar.appendChild(dayEl);
    }
    
    updateEventsList();
}

function updateEventsList() {
    const eventsList = document.getElementById('eventsList');
    eventsList.innerHTML = '';
    
    // Get events for current month and next month
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    let upcomingEvents = [];
    
    for (const [dateStr, eventName] of Object.entries(events)) {
        const eventDate = new Date(dateStr);
        const eventMonth = eventDate.getMonth();
        const eventYear = eventDate.getFullYear();
        
        if ((eventYear === year && eventMonth >= month) || eventYear > year) {
            upcomingEvents.push({ date: eventDate, name: eventName });
        }
    }
    
    upcomingEvents.sort((a, b) => a.date - b.date);
    
    if (upcomingEvents.length === 0) {
        eventsList.innerHTML = '<p style="color: var(--text-light);">No upcoming events</p>';
        return;
    }
    
    upcomingEvents.slice(0, 5).forEach(event => {
        const eventItem = document.createElement('div');
        eventItem.classList.add('event-item');
        eventItem.innerHTML = `
            <h4>${event.name}</h4>
            <span class="event-date">${event.date.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })}</span>
        `;
        eventsList.appendChild(eventItem);
    });
}

document.getElementById('prevMonth').addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

document.getElementById('nextMonth').addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Initialize calendar
renderCalendar();

// ============================================
// 4. STAFF DIRECTORY FILTERING
// ============================================

const filterBtns = document.querySelectorAll('.filter-btn');
const staffCards = document.querySelectorAll('.staff-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        // Filter staff cards
        staffCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.3s ease-out';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ============================================
// 5. ADMISSIONS FORM HANDLING
// ============================================

const admissionsForm = document.getElementById('admissionsForm');

if (admissionsForm) {
    admissionsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const studentName = document.getElementById('studentName').value;
        const parentEmail = document.getElementById('parentEmail').value;
        
        // Show success message
        alert(`Thank you! Application submitted for ${studentName}. We will contact you at ${parentEmail} within 2 business days.`);
        
        // Reset form
        admissionsForm.reset();
    });
}

// ============================================
// 6. PARENT PORTAL TABS
// ============================================

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// ============================================
// 7. GRADES DISPLAY
// ============================================

const studentSelect = document.getElementById('studentSelect');
const gradesDisplay = document.getElementById('gradesDisplay');
const gradesBody = document.getElementById('gradesBody');

const studentGrades = {
    student1: {
        name: 'Emma Johnson - Grade 5',
        grades: [
            { subject: 'Mathematics', q1: 92, q2: 94, q3: 91, q4: 93 },
            { subject: 'English', q1: 88, q2: 90, q3: 89, q4: 91 },
            { subject: 'Science', q1: 95, q2: 93, q3: 94, q4: 96 },
            { subject: 'Social Studies', q1: 87, q2: 89, q3: 88, q4: 90 },
            { subject: 'Physical Education', q1: 98, q2: 97, q3: 99, q4: 98 }
        ]
    },
    student2: {
        name: 'Liam Smith - Grade 8',
        grades: [
            { subject: 'Mathematics', q1: 85, q2: 87, q3: 86, q4: 88 },
            { subject: 'English', q1: 82, q2: 84, q3: 83, q4: 85 },
            { subject: 'Science', q1: 90, q2: 91, q3: 89, q4: 92 },
            { subject: 'History', q1: 86, q2: 88, q3: 87, q4: 89 },
            { subject: 'Art', q1: 93, q2: 92, q3: 94, q4: 93 }
        ]
    }
};

if (studentSelect) {
    studentSelect.addEventListener('change', (e) => {
        const studentId = e.target.value;
        
        if (!studentId) {
            gradesDisplay.style.display = 'none';
            return;
        }
        
        const student = studentGrades[studentId];
        gradesBody.innerHTML = '';
        
        student.grades.forEach(grade => {
            const average = ((grade.q1 + grade.q2 + grade.q3 + grade.q4) / 4).toFixed(1);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${grade.subject}</td>
                <td>${grade.q1}</td>
                <td>${grade.q2}</td>
                <td>${grade.q3}</td>
                <td>${grade.q4}</td>
                <td><strong>${average}</strong></td>
            `;
            gradesBody.appendChild(row);
        });
        
        gradesDisplay.style.display = 'block';
    });
}

// ============================================
// 8. SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// 9. SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe news cards, staff cards, etc.
document.querySelectorAll('.news-card, .staff-card, .announcement-item, .document-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// 10. FORM VALIDATION
// ============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// ============================================
// 11. HEADER SCROLL EFFECT
// ============================================

const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// 12. BUTTON HOVER EFFECTS
// ============================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ============================================
// 13. LAZY LOAD IMAGES (if any)
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// 14. LOCAL STORAGE FOR FORM DATA
// ============================================

// Save form data to localStorage before unload
window.addEventListener('beforeunload', () => {
    if (admissionsForm) {
        const formData = new FormData(admissionsForm);
        const data = Object.fromEntries(formData);
        localStorage.setItem('admissionsFormData', JSON.stringify(data));
    }
});

// Restore form data from localStorage on page load
window.addEventListener('load', () => {
    if (admissionsForm) {
        const savedData = localStorage.getItem('admissionsFormData');
        if (savedData) {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const field = document.querySelector(`[name="${key}"]`);
                if (field) {
                    field.value = data[key];
                }
            });
        }
    }
});

// ============================================
// 15. KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
    
    // Tab navigation for accessibility
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============================================
// 16. CONSOLE MESSAGE
// ============================================

console.log('%c🎓 School Portal Website', 'font-size: 20px; color: #2563eb; font-weight: bold;');
console.log('%cBuilt with vanilla HTML, CSS, and JavaScript', 'font-size: 14px; color: #6b7280;');
console.log('%cNo frameworks. Pure performance.', 'font-size: 12px; color: #f59e0b;');
