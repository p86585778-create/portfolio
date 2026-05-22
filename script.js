/* ==========================================================================
   INTERACTIVE SCRIPTING ENGINE - PRIYADARSHINI M PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* --------------------------------------------------------------------------
       1. MOBILE MENU TOGGLE SYSTEM
       -------------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navbar.classList.toggle('active');
        });

        // Close navbar when any link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navbar.classList.remove('active');
            });
        });
    }

    /* --------------------------------------------------------------------------
       2. TYPEWRITER EFFECT IN HERO SECTION
       -------------------------------------------------------------------------- */
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const words = JSON.parse(typewriterElement.getAttribute('data-words'));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';

        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                currentText = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            typewriterElement.textContent = currentText;

            let typingSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && currentText === currentWord) {
                typingSpeed = 2000; // Pause at the end of the word
                isDeleting = true;
            } else if (isDeleting && currentText === '') {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingSpeed = 300; // Pause before typing next word
            }

            setTimeout(type, typingSpeed);
        }

        // Start typewriter
        setTimeout(type, 800);
    }

    /* --------------------------------------------------------------------------
       3. NEURAL NETWORK / ELECTRONIC CIRCUIT CANVAS BACKGROUND
       -------------------------------------------------------------------------- */
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };

        // Adjust canvas dimensions
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Track Mouse Movement
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Particle Blueprint
        class Particle {
            constructor(x, y, dx, dy, size, color) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = dy;
                this.size = size;
                this.color = color;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                // Border Collisions
                if (this.x + this.size > canvas.width || this.x - this.size < 0) {
                    this.dx = -this.dx;
                }
                if (this.y + this.size > canvas.height || this.y - this.size < 0) {
                    this.dy = -this.dy;
                }

                // Increment motion
                this.x += this.dx;
                this.y += this.dy;

                // Mouse interaction glow lines
                if (mouse.x && mouse.y) {
                    let distance = Math.hypot(this.x - mouse.x, this.y - mouse.y);
                    if (distance < mouse.radius) {
                        // Slowly nudge particles towards the mouse
                        const forceDirectionX = (mouse.x - this.x) / distance;
                        const forceDirectionY = (mouse.y - this.y) / distance;
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x += forceDirectionX * force * 1.2;
                        this.y += forceDirectionY * force * 1.2;
                    }
                }

                this.draw();
            }
        }

        // Initialize particles array
        function initParticles() {
            particles = [];
            // Scale density to viewport width
            const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 11000), 100);
            
            for (let i = 0; i < numberOfParticles; i++) {
                let size = Math.random() * 2 + 1;
                let x = Math.random() * (canvas.width - size * 2) + size;
                let y = Math.random() * (canvas.height - size * 2) + size;
                // Velocities
                let dx = (Math.random() - 0.5) * 0.5;
                let dy = (Math.random() - 0.5) * 0.5;
                
                // Cyan or purple colors representing EEE & AI
                let colorIndex = Math.floor(Math.random() * 2);
                let color = colorIndex === 0 ? 'rgba(0, 242, 254, 0.45)' : 'rgba(185, 0, 255, 0.45)';

                particles.push(new Particle(x, y, dx, dy, size, color));
            }
        }

        // Dynamic Line Connections (Circuit grid/neural lines)
        function connectParticles() {
            let maxDistance = 120;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let distance = Math.hypot(particles[a].x - particles[b].x, particles[a].y - particles[b].y);
                    
                    if (distance < maxDistance) {
                        let opacity = (1 - (distance / maxDistance)) * 0.18;
                        ctx.strokeStyle = `rgba(0, 242, 254, ${opacity})`;
                        
                        // Alternate lines color if they link purple nodes
                        if (particles[a].color.includes('185') && particles[b].color.includes('185')) {
                            ctx.strokeStyle = `rgba(185, 0, 255, ${opacity})`;
                        }

                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Animation Loop
        function animateCanvas() {
            requestAnimationFrame(animateCanvas);
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => particle.update());
            connectParticles();
        }

        initParticles();
        animateCanvas();

        // Responsive layout resizing
        window.addEventListener('resize', () => {
            initParticles();
        });
    }

    /* --------------------------------------------------------------------------
       4. SCROLL PROGRESS INDICATOR & HEADER SCROLL STATE
       -------------------------------------------------------------------------- */
    const scrollProgress = document.getElementById('scrollProgress');
    const header = document.querySelector('.header');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        // Progress bar width updates
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }

        // Header scrolled classes
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Back to top opacity toggle
        if (backToTop) {
            if (window.scrollY > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
        
        // Highlight active nav links on scroll
        highlightNavLinks();
    });

    // Back to top scroll execution
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* --------------------------------------------------------------------------
       5. ACTIVE NAVIGATION INDICATOR ON SCROLL
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section');
    function highlightNavLinks() {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    /* --------------------------------------------------------------------------
       6. INTERSECTION OBSERVER FOR SCROLL REVEALS & METRIC/SKILLS LOAD
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const statNumbers = document.querySelectorAll('.stat-number');

    let metricsTriggered = false;
    let skillsTriggered = false;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger reveal transitions
                entry.target.classList.add('reveal-visible');
                
                // Specific handles for metrics section elements
                if (entry.target.id === 'about' && !metricsTriggered) {
                    statNumbers.forEach(num => animateStat(num));
                    metricsTriggered = true;
                }

                // Specific handles for skills progress bars
                if (entry.target.id === 'skills' && !skillsTriggered) {
                    skillBars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-width');
                        bar.style.width = targetWidth;
                    });
                    skillsTriggered = true;
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => sectionObserver.observe(el));
    
    // Explicitly observe parent IDs to prompt counters if cards load faster
    const aboutSection = document.getElementById('about');
    if (aboutSection) sectionObserver.observe(aboutSection);

    const skillsSection = document.getElementById('skills');
    if (skillsSection) sectionObserver.observe(skillsSection);

    // Number Incrementor for Stats Grid
    function animateStat(statElement) {
        const target = parseInt(statElement.getAttribute('data-target'));
        let count = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / target), 30);
        
        const timer = setInterval(() => {
            count++;
            statElement.textContent = count;
            if (count >= target) {
                statElement.textContent = target;
                clearInterval(timer);
            }
        }, stepTime);
    }

    /* --------------------------------------------------------------------------
       7. PROJECT CATEGORIES FILTER MECHANISM
       -------------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card-wrapper');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active states
                filterButtons.forEach(button => button.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.classList.remove('hide');
                        // Small timeout to allow css display to kick in before transition
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.transform = 'scale(0.85)';
                        card.style.opacity = '0';
                        setTimeout(() => {
                            card.classList.add('hide');
                        }, 350);
                    }
                });
            });
        });
    }

    /* --------------------------------------------------------------------------
       8. SECURE CONTACT TERMINAL FORM DIAGNOSTIC
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const terminalResponse = document.getElementById('terminalResponse');
    const terminalBody = document.getElementById('terminalBody');
    const submitBtn = document.getElementById('formSubmitBtn');

    if (contactForm && terminalResponse && terminalBody) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('formName').value;
            const email = document.getElementById('formEmail').value;
            const subject = document.getElementById('formSubject').value;
            const message = document.getElementById('formMessage').value;

            // Display Terminal Box
            terminalResponse.classList.add('show');
            terminalBody.innerHTML = '';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.6';

            // Logs sequence to output inside terminal simulation
            const logs = [
                `$ system_diagnostic.sh --initiate --target="Priyadarshini M"`,
                `> Establishing secure connection gateway... [SUCCESS]`,
                `> Resolving mail transmission route...`,
                `  IP: 192.168.4.150 -> PORT: 465 (SMTP-SSL)`,
                `> Authenticating user payload for sender: "${name}"`,
                `> Encrypting message envelope with SHA-256 standard...`,
                `> Dispatching data package: "${subject}"...`,
                `> Status check: 200 OK | Message securely buffered.`,
                `\n[SUCCESS] Dear ${name}, your transmission is securely received. I'll respond back to ${email} as soon as systems recover from sleep routines!`,
                `$ _`
            ];

            let logIndex = 0;

            function printLog() {
                if (logIndex < logs.length) {
                    const line = document.createElement('div');
                    line.style.marginBottom = '0.4rem';
                    
                    // Style lines based on contents
                    if (logs[logIndex].startsWith('$')) {
                        line.style.color = '#00f2fe'; // cyan command
                    } else if (logs[logIndex].includes('[SUCCESS]')) {
                        line.style.color = '#2ed573'; // green status
                    } else if (logs[logIndex].startsWith('>')) {
                        line.style.color = '#f1f2f6'; // white status
                    } else {
                        line.style.color = '#a4b0be'; // muted info
                    }

                    line.textContent = logs[logIndex];
                    terminalBody.appendChild(line);
                    
                    // Auto-scroll inside terminal wrapper
                    terminalResponse.scrollTop = terminalResponse.scrollHeight;

                    logIndex++;
                    setTimeout(printLog, 450); // Speed of terminal output logs
                } else {
                    // Reset fields & enable buttons
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                }
            }

            // Begin typing diagnostic
            printLog();
        });
    }

    // Add high tech detail click effects for Demos
    const demoLinks = document.querySelectorAll('.demo-link');
    demoLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href') === '#') {
                e.preventDefault();
                alert("Simulated Secure Connection: This project demo represents an internal local network circuit or local generative system model! Codes are available in the respective GitHub repositories.");
            }
        });
    });
});
