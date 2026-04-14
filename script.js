/**
 * script.js - CRUMPLED ZINE PRO
 * Logic for Tanveer Razaq Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------
       1. MINIMAL PRECISION CURSOR (ZENITH PHYSICS)
       - dot : Fast tracking (Precision)
       - ring: Silky lagging (Aesthetics)
    ------------------------------------------------------------- */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let dotX = mouseX;
    let dotY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;

    if (window.innerWidth > 1024 && cursorDot && cursorRing) {
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const lerp = (a, b, t) => a + (b - a) * t;

        const animateCursor = () => {
            // Dot: High-precision tracking
            dotX = lerp(dotX, mouseX, 0.2);
            dotY = lerp(dotY, mouseY, 0.2);
            
            // Ring: Silky lagging physics
            ringX = lerp(ringX, mouseX, 0.1);
            ringY = lerp(ringY, mouseY, 0.1);

            cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
            cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

            requestAnimationFrame(animateCursor);
        };

        requestAnimationFrame(animateCursor);

        // Global Hover Feedback
        document.querySelectorAll('.hover-target, a, button, input, textarea').forEach(target => {
            target.addEventListener('mouseenter', () => {
                cursorRing.classList.add('hover-active');
                cursorDot.classList.add('hover-active');
            });
            target.addEventListener('mouseleave', () => {
                cursorRing.classList.remove('hover-active');
                cursorDot.classList.remove('hover-active');
            });
        });
    }





    /* -------------------------------------------------------------
       2. TYPEWRITER EFFECT (HERO)
    ------------------------------------------------------------- */
    const typeWriterElement = document.getElementById('typewriter');
    const typeWriterWords = ["ARCHITECT.", "FOUNDER.", "ENGINEER.", "KINETIC FIVE."];
    let wordIndex  = 0;
    let charIndex  = 0;
    let isDeleting = false;
    let typeSpeed  = 100;

    function type() {
        if (!typeWriterElement) return;
        const currentWord = typeWriterWords[wordIndex];

        if (isDeleting) {
            typeWriterElement.innerText = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            typeWriterElement.innerText = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 120;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed  = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex  = (wordIndex + 1) % typeWriterWords.length;
            typeSpeed  = 300;
        }

        setTimeout(type, typeSpeed);
    }
    setTimeout(type, 800);


    /* -------------------------------------------------------------
       3. SCROLL OBSERVERS
    ------------------------------------------------------------- */
    document.querySelectorAll('.split-text-anim').forEach(el => {
        const text = el.innerText;
        el.innerText = '';
        text.split(' ').forEach(word => {
            const span = document.createElement('span');
            span.classList.add('char');
            span.innerText = word + '\u00A0';
            el.appendChild(span);
        });
    });

    const baseObsOpts = { threshold: 0.15, rootMargin: "0px 0px -40px 0px" };
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            if (entry.target.classList.contains('split-text-anim')) {
                entry.target.querySelectorAll('.char').forEach((char, i) => {
                    setTimeout(() => char.classList.add('visible'), i * 80);
                });
            }
            if (entry.target.classList.contains('animate-text')) {
                entry.target.classList.add('visible');
            }
            observer.unobserve(entry.target);
        });
    }, baseObsOpts);

    document.querySelectorAll('.split-text-anim, .animate-text').forEach(el => revealObserver.observe(el));

    const connectorObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.section-connector').forEach(el => connectorObserver.observe(el));


    /* -------------------------------------------------------------
       4. ACTIVE NAV HIGHLIGHT
    ------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.ultimate-nav a[href^="#"]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        });
    }, { threshold: 0.45 });

    sections.forEach(s => sectionObserver.observe(s));


    /* -------------------------------------------------------------
       5. 3D TILT PHYSICS
    ------------------------------------------------------------- */
    document.querySelectorAll('.tilt-3d').forEach(container => {
        const inner = container.children[0];
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x    = e.clientX - rect.left  - rect.width  / 2;
            const y    = e.clientY - rect.top   - rect.height / 2;
            const mX   = 20 / (rect.width  / 2);
            const mY   = 20 / (rect.height / 2);
            inner.style.transform = `perspective(1000px) rotateX(${-(y * mY)}deg) rotateY(${x * mX}deg) scale3d(1.05,1.05,1.05)`;
        });

        container.addEventListener('mouseleave', () => {
            const isMini = inner.classList.contains('miniature');
            inner.style.transform = `${isMini ? 'rotate(5deg)' : 'rotate(3deg)'} scale3d(1,1,1)`;
        });
    });


    /* -------------------------------------------------------------
       6. CONTACT FORM HANDLING
    ------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.btn-submit');
            const originalText = btn.innerText;

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Feedback
            btn.innerText = "DISPATCHING...";
            btn.style.opacity = "0.7";
            btn.disabled = true;

            try {
                // Initialize Supabase (Ensure your bundler resolves process.env!)
                // NOTE: If using CDN, this requires window.supabase.createClient instead of import.
                const { createClient } = await import('@supabase/supabase-js');
                const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

                const { error } = await supabase
                    .from('contact_entries')
                    .insert([{ 
                        full_name: name, 
                        email_address: email, 
                        message_body: message 
                    }]);

                if (!error) {
                    btn.innerText = "MEMO SENT ✓";
                    btn.style.background = "#27ae60"; // Green for success
                    btn.style.borderColor = "#27ae60";
                    contactForm.reset();
                    alert("Dispatch sent to Tanveer's inbox!");
                } else {
                    console.error("Supabase Error:", error);
                    btn.innerText = "FAILED ✗"; 
                    btn.style.background = "var(--accent-red)";
                }
            } catch (error) {
                console.error("Supabase integration error. Are environment variables set?", error);
                btn.innerText = "SERVER ERROR ✗"; 
                btn.style.background = "var(--accent-red)";
            } finally {
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = ""; 
                    btn.style.borderColor = "";
                    btn.style.opacity = "";
                    btn.disabled = false;
                }, 3000);
            }
        });
    }


    /* -------------------------------------------------------------
       7. SMOOTH SCROLLING
    ------------------------------------------------------------- */
    document.querySelectorAll('.ultimate-nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const top = target.getBoundingClientRect().top + window.pageYOffset - 100;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* -------------------------------------------------------------
       8. TRUE MOBILE ZENITH NAVIGATION
    ------------------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const navLinksList = document.getElementById('navLinks');

    if (menuToggle && navLinksList) {
        menuToggle.addEventListener('click', () => {
            const isActive = navLinksList.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = isActive ? 'hidden' : 'auto';
        });

        // Close menu on link click
        navLinksList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

});
