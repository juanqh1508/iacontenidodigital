document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Copy to Clipboard Functionality
    const copyButtons = document.querySelectorAll('.copy-btn, .copy-btn-small');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const textToCopy = button.getAttribute('data-copy');
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                // visual feedback
                const originalContent = button.innerHTML;
                button.innerHTML = '<i data-lucide="check"></i> ¡Copiado!';
                button.classList.add('copied');
                lucide.createIcons();

                setTimeout(() => {
                    button.innerHTML = originalContent;
                    button.classList.remove('copied');
                    lucide.createIcons();
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar: ', err);
            });
        });
    });

    // Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');

            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }

            // Re-initialize icons for newly visible content
            lucide.createIcons();
        });
    });

    // Scroll Reveal Animation (Simple Implementation)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.card, .step-card-v2, .activity-card-v2, .util-card-v2');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // Custom CSS for revealed elements
    const style = document.createElement('style');
    style.textContent = `
        .reveal {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Simple Timer Logic (Visual only for now)
    const timerBadge = document.querySelector('.timer-badge');
    if (timerBadge) {
        timerBadge.addEventListener('click', () => {
            let minutes = 15;
            let seconds = 0;
            
            // This is just a placeholder if we wanted to add a real timer later
            // alert('¡El tiempo ha comenzado! Tienes 15 minutos.');
        });
    }
});
