document.addEventListener('DOMContentLoaded', () => {
    // 1. Copy to Clipboard Functionality
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Find the adjacent pre code block
            const codeBlock = btn.closest('.code-header').nextElementSibling;
            if (codeBlock && codeBlock.tagName === 'PRE') {
                const textToCopy = codeBlock.textContent.trim();
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // Visual feedback
                    const originalIcon = btn.innerHTML;
                    btn.innerHTML = '<i class="ph ph-check"></i>';
                    btn.classList.add('copied');
                    
                    setTimeout(() => {
                        btn.innerHTML = originalIcon;
                        btn.classList.remove('copied');
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                });
            }
        });
    });

    // 2. Interactive Checklist Progress
    const checkboxes = document.querySelectorAll('.check-item input[type="checkbox"]');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const totalChecks = checkboxes.length;

    function updateProgress() {
        const checkedCount = document.querySelectorAll('.check-item input[type="checkbox"]:checked').length;
        const percentage = (checkedCount / totalChecks) * 100;
        
        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `${checkedCount}/${totalChecks} Completed`;
        
        // Add a slight glow effect if 100%
        if (percentage === 100) {
            progressFill.style.boxShadow = '0 0 10px rgba(16, 185, 129, 0.8)';
            progressFill.style.background = 'var(--accent-success)';
        } else {
            progressFill.style.boxShadow = 'none';
            progressFill.style.background = 'var(--gradient-brand)';
        }
    }

    checkboxes.forEach(box => {
        box.addEventListener('change', updateProgress);
    });

    // Initialize progress
    updateProgress();

    // 3. Scroll Reveal Animation for Elements
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once it has faded in
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        elementObserver.observe(el);
    });

    // 4. Sidebar Active Link Highlighting
    const sections = document.querySelectorAll('section, header.hero');
    const navLinks = document.querySelectorAll('.sidebar .nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Allow buffer for the top padding/margin
            if (scrollY >= (sectionTop - 200)) {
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
});
