document.addEventListener('DOMContentLoaded', () => {
    // const socket = io();
    const chatButton = document.getElementById('chat-button');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const sendMessage = document.getElementById('send-message');
    const userMessage = document.getElementById('user-message');
    const chatMessages = document.getElementById('chat-messages');

    const autoInfo = {
        "fare": {
            "base": "₹40",
            "perKm": "₹18",
            "waiting": "₹1.50/min",
            "night": "+50%"
        },
        "contact": {
            "phone": "+919876543210",
            "email": "info@maduraimeterauto.com",
            "address": "123 Main Street, Madurai, Tamil Nadu, India"
        },
        "services": [
            "Low Fare",
            "Quick Pickup",
            "Great Service",
            "Safety Ride",
            "Comfortable Ride",
            "Friendly Drivers"
        ],
        "reviews": [
            {
                "text": "Excellent service! The driver was on time and very polite.",
                "author": "Rajesh K."
            },
            {
                "text": "Very comfortable ride and affordable prices. Highly recommended!",
                "author": "Priya S."
            },
            {
                "text": "The best auto service in Madurai. Always my first choice!",
                "author": "Muthu R."
            }
        ]
    };

    // Ensure chat window is initially hidden
    chatWindow.classList.add('hidden');

    // Toggle chat window visibility when chat button is clicked
    chatButton.addEventListener('click', () => {
        chatWindow.classList.toggle('hidden');
        // Add a welcome message when the chat is opened for the first time
        if (!chatWindow.classList.contains('hidden') && chatMessages.children.length === 0) {
            addMessage('Tezi', 'Welcome to Madurai Meter Auto! How can I assist you today?', 'bot');
        }
        if (!chatWindow.classList.contains('hidden')) {
            userMessage.focus();
        }
    });

    closeChat.addEventListener('click', () => {
        chatWindow.classList.add('hidden');
    });

    sendMessage.addEventListener('click', sendUserMessage);

    userMessage.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendUserMessage();
        }
    });

    function sendUserMessage() {
        const message = userMessage.value.trim();
        if (message) {
            addMessage('You', message, 'user');
            const response = generateResponse(message);
            addMessage('Tezi', response, 'bot');
            userMessage.value = '';
        }
    }

    function addMessage(sender, message, type) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', `${type}-message`);
        messageElement.textContent = message;
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function generateResponse(message) {
        message = message.toLowerCase();
        if (message.includes('fare') || message.includes('price') || message.includes('cost')) {
            return `Our fare details are as follows:\nBase Fare: ${autoInfo.fare.base}\nPer KM: ${autoInfo.fare.perKm}\nWaiting Charge: ${autoInfo.fare.waiting}\nNight Fare: ${autoInfo.fare.night}`;
        } else if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('address')) {
            return `You can contact us at:\nPhone: ${autoInfo.contact.phone}\nEmail: ${autoInfo.contact.email}\nAddress: ${autoInfo.contact.address}`;
        } else if (message.includes('service') || message.includes('offer')) {
            return `We offer the following services:\n${autoInfo.services.join('\n')}`;
        } else if (message.includes('review') || message.includes('feedback')) {
            const reviewsText = autoInfo.reviews.map(review => `"${review.text}" - ${review.author}`).join('\n');
            return `Here are some reviews from our customers:\n${reviewsText}`;
        } else if (message.includes('book') || message.includes('ride')) {
            return `To book a ride, please call us at ${autoInfo.contact.phone}. We'll be happy to assist you!`;
        } 
        else if (message.includes('hi') || message.includes('hello')) {
            return `Hi! How can I help you? We'll be happy to assist you!`;
        }
        else {
            return "I'm sorry, I couldn't understand your question. Can you please rephrase it or ask about our fares, services, contact information, or customer reviews?";
        }
    }

    const connectForm = document.getElementById('connect-form');
    if (connectForm) {
        connectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const comments = document.getElementById('comments').value.trim();
    
            console.log("Form submitted. Values:", { name, email, phone, comments });
    
            // Basic client-side validation
            if (!name || !email || !phone || !comments) {
                console.log("Validation failed: All fields are required");
                showPopup('Error', 'All fields are required.');
                return;
            }
    
            if (!email.includes('@') || !email.includes('.')) {
                console.log("Validation failed: Invalid email");
                showPopup('Error', 'Please enter a valid email address.');
                return;
            }
    
            if (phone.length !== 10 || !/^\d+$/.test(phone)) {
                console.log("Validation failed: Invalid phone number");
                showPopup('Error', 'Phone number must be 10 digits.');
                return;
            }
    
            console.log("All validations passed. Submitting form...");
    
            // Send the data to the backend
            fetch('/api/submit_form', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, phone, comments }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    console.log("Form submission successful");
                    showPopup('Success', 'Thank you for connecting with us! We will get back to you soon.');
                    connectForm.reset();
                } else {
                    console.log("Form submission failed:", data.message);
                    showPopup('Error', data.message || 'There was an error submitting the form. Please try again.');
                }
            })
            .catch((error) => {
                console.error('Error:', error);
                showPopup('Error', 'There was an error submitting the form. Please try again later.');
            });
        });
    }


});

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get all sections that have an ID defined
    const sections = document.querySelectorAll("section[id]");
    
    // Get all items with class nav-link
    const navLinks = document.querySelectorAll(".nav-link");

    // Add an event listener listening for scroll
    window.addEventListener("scroll", navHighlighter);

    function navHighlighter() {
        // Get current scroll position
        let scrollY = window.pageYOffset;
        
        // Now we loop through sections to get height, top and ID values for each
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop -150 // Adjust this value based on your navbar height
            const sectionId = current.getAttribute("id");
            
            // If our current scroll position enters the space where current section on screen is, add .active class to corresponding navigation link, else remove it
            // To know which link needs an active class, we use sectionId variable we are getting while looping through sections as a selector
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(".nav-link[href*=" + sectionId + "]").classList.add("active");
            } else {
                document.querySelector(".nav-link[href*=" + sectionId + "]").classList.remove("active");
            }
        });
    }
});
// Add this new script for auto-closing navbar
document.addEventListener('DOMContentLoaded', function() {
    var navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    var navbarToggler = document.querySelector('.navbar-toggler');
    var navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarCollapse.classList.remove('show');
            }
        });
    });
});

// Enhanced JavaScript for professional popup
function showPopup(title, message, type = 'info') {
    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.innerHTML = `
        <div class="popup-content ${type}">
            <div class="popup-header">
                <h2>${title}</h2>
                <button class="close-btn">&times;</button>
            </div>
            <div class="popup-body">
                <p>${message}</p>
            </div>
            <div class="popup-footer">
                <button class="ok-btn">OK</button>
            </div>
        </div>
    `;
    document.body.appendChild(popup);

 // Close popup when clicking the close button or OK button
 const closeBtn = popup.querySelector('.close-btn');
 const okBtn = popup.querySelector('.ok-btn');
 const closePopup = () => {
     popup.classList.add('fade-out');
     setTimeout(() => popup.remove(), 300); // Remove after fade out animation
 };

 closeBtn.addEventListener('click', closePopup);
 okBtn.addEventListener('click', closePopup);

 // Close popup when clicking outside
 popup.addEventListener('click', (e) => {
     if (e.target === popup) closePopup();
 });

 // Add fade-in class after a short delay to trigger animation
 setTimeout(() => popup.classList.add('fade-in'), 10);
}
function sendMessage() {
    var message = document.getElementById('chat-input').value;
    fetch('index.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'action=chat&message=' + encodeURIComponent(message)
    })
    .then(response => response.json())
    .then(data => {
        // Update chat window with response
        var chatMessages = document.getElementById('chat-messages');
        chatMessages.innerHTML += '<div class="user-message">' + message + '</div>';
        chatMessages.innerHTML += '<div class="bot-message">' + data.message + '</div>';
        document.getElementById('chat-input').value = '';
    });
}

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Get form values
    var name = this.querySelector('[name="name"]').value.trim();
    var email = this.querySelector('[name="email"]').value.trim();
    var phone = this.querySelector('[name="phone"]').value.trim();
    var comments = this.querySelector('[name="comments"]').value.trim();

    // Basic client-side validation
    if (!name || !email || !phone || !comments) {
        console.log("Validation failed: All fields are required");
        showPopup('Error', 'All fields are required.');
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        console.log("Validation failed: Invalid email");
        showPopup('Error', 'Please enter a valid email address.');
        return;
    }

    if (phone.length !== 10 || !/^\d+$/.test(phone)) {
        console.log("Validation failed: Invalid phone number");
        showPopup('Error', 'Phone number must be 10 digits.');
        return;
    }
    var formData = new FormData(this);
    formData.append('action', 'submit_form');
    
    fetch('index.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // alert('Success: ' + data.message);
            showPopup('Success', 'Thank you for connecting with us! We will get back to you soon.');
            // Optionally clear the form on success
            this.reset();
        } else {
            // alert('Error: ' + data.message);
            showPopup('Error', data.message || 'There was an error submitting the form. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showPopup('Error', data.message || 'There was an error submitting the form. Please try again.');
        // alert('An error occurred while submitting the form. Please try again.');
    });
});

/*let current = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    dots[i].classList.toggle('active', i === index);
  });
  current = index;
}

function nextSlide() {
  let next = (current + 1) % slides.length;
  showSlide(next);
}

function prevSlide() {
  let prev = (current - 1 + slides.length) % slides.length;
  showSlide(prev);
}

function currentSlide(index) {
  showSlide(index);
}

// Initialize
showSlide(current);*/

$('.carousel-testimonial').owlCarousel({
		    loop:true,
		    margin:0,
		    responsiveClass:true,
		    responsive:{
		        0:{
		            items:1,
		            nav:true
		        },
		        600:{
		            items:3,
		            nav:false
		        },
		        1000:{
		            items:3,
		            nav:true,
		            loop:false
		        }
		    }
		})


