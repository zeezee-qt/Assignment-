
    // Contact Form
    var contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var name = document.getElementById('name').value;
            var email = document.getElementById('email').value;
            var message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Show loading
            var btn = contactForm.querySelector('button');
            btn.textContent = 'Sending...';
            btn.disabled = true;
            
            // Simulate sending
            setTimeout(() => {
                alert('Message sent successfully!');
                contactForm.reset();
                btn.textContent = 'Send Message';
                btn.disabled = false;
            }, 1500);
        });
    }

    // Newsletter Form
    var newsletterForm = document.querySelector('.footer-col form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var email = newsletterForm.querySelector('input[type="email"]').value;
            
            if (!email) {
                alert('Please enter your email');
                return;
            }
            
            // Show loading
            var btn = newsletterForm.querySelector('button');
            btn.textContent = 'Subscribing...';
            btn.disabled = true;
            
            // Simulate subscription
            setTimeout(() => {
                alert('Thanks for subscribing!');
                newsletterForm.reset();
                btn.textContent = 'Subscribe';
                btn.disabled = false;
            }, 1000);
        });
    }
