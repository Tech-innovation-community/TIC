// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', (e) => {
        e.preventDefault();
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Members data
const members = [
    {
        name: "ABDULKADRI MUKHSIN ALLY",
        skills: "Software Web & App Developer • Ethical Hacker • Blender Animation • Unity Game Development",
        role: "Head of Department",
        image: "https://i.ibb.co/Kc2RKHWf/abdulkadri.jpg",
        description: "Experienced software developer with expertise in web and mobile app development. Specializes in ethical hacking, 3D animation using Blender, and game development with Unity. Leads the TIC community with passion for innovation and technology education."
    },
    {
        name: "EDSON ATHANAS",
        skills: "Cybersecurity & Ethical Hacking • Operating Systems • Computer Maintenance • Network Basics",
        image: "https://i.ibb.co/gMjcwtHh/edson.jpg",
        description: "Cybersecurity specialist with deep knowledge in ethical hacking and system security. Expert in various operating systems and computer maintenance with strong foundation in networking fundamentals."
    },
    {
        name: "RAMADHANI KALLA",
        skills: "Networking • Database Management",
        image: "https://i.ibb.co/p6rwZTjD/ramadhani.jpg",
        description: "Network infrastructure specialist with extensive experience in database management systems. Focuses on creating robust network solutions and efficient data management strategies."
    },
    {
        name: "BARAKA RASHIDI NGONYANI",
        skills: "Networking Specialist",
        image: "https://i.ibb.co/4nQ3YmPy/baraka.jpg",
        description: "Dedicated networking professional with expertise in network design, implementation, and troubleshooting. Specializes in creating secure and efficient network infrastructures."
    },
    {
        name: "MOHAMMED ALLY",
        skills: "Graphics Design • Software & App Development",
        image: "https://i.ibb.co/1GwfsvyX/mohammed-ally.jpg",
        description: "Creative professional combining artistic design skills with technical development expertise. Specializes in creating visually appealing applications and user interfaces."
    },
    {
        name: "IBRAHIM DONALD",
        skills: "Networking • Cybersecurity",
        image: "https://i.ibb.co/p6MMVj73/ibrahim.jpg",
        description: "Network security expert with comprehensive knowledge in cybersecurity protocols and network infrastructure. Focuses on creating secure network environments and threat prevention."
    },
    {
        name: "SAIDI OMARI",
        skills: "Software Engineer",
        image: "https://i.ibb.co/Sw5zDnrQ/saidi.jpg",
        description: "Skilled software engineer with experience in developing robust applications and systems. Passionate about clean code, software architecture, and innovative problem-solving approaches."
    },
    {
        name: "GALOUS",
        skills: "Design & Creativity",
        image: "https://i.ibb.co/wF0DBxbx/galous.jpg",
        description: "Creative designer with a keen eye for aesthetics and user experience. Specializes in visual design, branding, and creating engaging digital experiences that captivate users."
    },
    {
        name: "RASHADI ALMASI CHIKAWE",
        skills: "Website Specialist • Computer Maintenance • Graphic Design",
        image: "https://i.ibb.co/gbvpNcRV/rashadi.jpg",
        description: "Multi-skilled professional specializing in website development, computer maintenance, and graphic design. Combines technical expertise with creative design skills to deliver comprehensive digital solutions."
    },
    {
        name: "PAULO MIGARU",
        skills: "Networking • Database Management",
        image: "https://i.ibb.co/default/paulo.jpg",
        description: "Network and database specialist with expertise in designing and managing complex data systems. Focuses on optimizing network performance and ensuring data integrity and security."
    },
    {
        name: "DORCUS BAPTIST",
        skills: "Software Engineer",
        image: "https://i.ibb.co/Kj4By8gB/dorcus.jpg",
        description: "Talented software engineer with passion for developing innovative applications. Specializes in modern programming languages and frameworks, with focus on scalable software solutions."
    },
    {
        name: "FRANK TARIMO",
        skills: "Software Engineer (Web & App) • Computer Maintenance • Networking • Hardware Engineer • Operating System • Robotics Engineer",
        image: "https://i.ibb.co/HkJPT8r/frank.jpg",
        description: "Versatile engineer with expertise spanning software development, hardware engineering, and robotics. Combines deep technical knowledge across multiple domains to create innovative technological solutions."
    },
    {
        name: "MOHAMMED SAIDI",
        skills: "Software Web & App Developer",
        image: "https://i.ibb.co/zVzYcx2D/mohammed-saidi.jpg",
        description: "Dedicated web and mobile application developer with focus on creating user-friendly and efficient digital solutions. Passionate about modern development frameworks and best practices."
    }
];

// Load members into the DOM
function loadMembers() {
    const membersGrid = document.getElementById('members-grid');
    
    members.forEach(member => {
        const memberCard = document.createElement('div');
        memberCard.className = 'member-card';
        memberCard.onclick = () => openMemberProfile(member);
        
        const roleText = member.role ? `<div class="member-role" style="color: #2563eb; font-weight: 500; margin-bottom: 0.5rem;">${member.role}</div>` : '';
        
        memberCard.innerHTML = `
            <div class="member-image">
                <img src="${member.image}" alt="${member.name}" onerror="this.src='https://via.placeholder.com/80x80/2563eb/ffffff?text=${member.name.charAt(0)}'">
            </div>
            ${roleText}
            <h3 class="member-name">${member.name}</h3>
            <div class="member-skills">${member.skills}</div>
            <button class="view-profile-btn">View Profile</button>
        `;
        
        membersGrid.appendChild(memberCard);
    });
}

// Member profile modal functionality
function openMemberProfile(member) {
    const modal = document.getElementById('member-modal');
    const modalContent = document.getElementById('modal-member-content');
    
    const roleText = member.role ? `<div class="modal-member-role">${member.role}</div>` : '';
    
    modalContent.innerHTML = `
        <div class="modal-member-image">
            <img src="${member.image}" alt="${member.name}" onerror="this.src='https://via.placeholder.com/120x120/2563eb/ffffff?text=${member.name.charAt(0)}'">
        </div>
        ${roleText}
        <h2 class="modal-member-name">${member.name}</h2>
        <div class="modal-member-skills">${member.skills}</div>
        <div class="modal-member-description">${member.description}</div>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeMemberProfile() {
    const modal = document.getElementById('member-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('member-modal');
    if (event.target === modal) {
        closeMemberProfile();
    }
}

// Projects tab functionality
function showProjects(type) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-button').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Hide all project grids
    document.querySelectorAll('.projects-grid').forEach(grid => {
        grid.classList.remove('active');
    });
    
    // Show selected tab and grid
    event.target.classList.add('active');
    document.getElementById(`${type}-projects`).classList.add('active');
}

// Contact form handling
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 70;
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadMembers();
    
    // Ensure mobile menu works after DOM is loaded
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Add loading animation to member cards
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
    
    // Observe member cards for animation
    setTimeout(() => {
        document.querySelectorAll('.member-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});

// Add click effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        let ripple = document.createElement('span');
        let rect = this.getBoundingClientRect();
        let size = Math.max(rect.width, rect.height);
        let x = e.clientX - rect.left - size / 2;
        let y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);