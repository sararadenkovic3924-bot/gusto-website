const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('name');
const contactEmail = document.getElementById('email');
const contactMessage = document.getElementById('message');

const nameRegex = /^[A-Za-z\s]{3,50}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(input, message) {
    input.nextElementSibling.textContent = message;
}

function clearError(input) {
    input.nextElementSibling.textContent = '';
}

function validateContactForm() {
    let valid = true;

    if (!contactName.value.trim()) {
        showError(contactName, 'Name is required');
        valid = false;
    } else if (!nameRegex.test(contactName.value.trim())) {
        showError(contactName, 'Name must contain only letters and be longer than 3 characters');
        valid = false;
    } else {
        clearError(contactName);
    }

    if (!contactEmail.value.trim()) {
        showError(contactEmail, 'Email is required');
        valid = false;
    } else if (!emailRegex.test(contactEmail.value.trim())) {
        showError(contactEmail, 'Email is not valid');
        valid = false;
    } else {
        clearError(contactEmail);
    }

    if (!contactMessage.value.trim()) {
        showError(contactMessage, 'Message is required');
        valid = false;
    } else if (contactMessage.value.trim().length < 10) {
        showError(contactMessage, 'Message must have at least 10 characters');
        valid = false;
    } else {
        clearError(contactMessage);
    }

    return valid;
}

contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    if(validateContactForm()){
        contactForm.reset();
        contactForm.querySelectorAll('.help-block').forEach(p => p.textContent = '');
    }
});
const menuContainer = document.getElementById('restaurant-menu');
if(menuContainer){
    const newMenuItem = document.createElement('div');
    newMenuItem.classList.add('menu-item');
    newMenuItem.innerHTML = `
        <div class="menu-item-name">JS Special Dish</div>
        <div class="menu-item-price">$12</div>
        <div class="menu-item-description">This dish was added dynamically using JS.</div>
    `;
    const firstMenuSection = menuContainer.querySelector('.menu-section');
    if(firstMenuSection) firstMenuSection.appendChild(newMenuItem);
}

const menuSections = document.querySelectorAll('.menu-section');

let mainCourseSection;
menuSections.forEach(section => {
  const title = section.querySelector('.menu-section-title');
  if (title && title.textContent.trim() === 'Main Course') {
    mainCourseSection = section;
  }
});

if (mainCourseSection) {
  const newMenuItem = document.createElement('div');
  newMenuItem.classList.add('menu-item');
  newMenuItem.innerHTML = `
    <div class="menu-item-name">Vegetarian Lasagne</div>
    <div class="menu-item-price">$16</div>
    <div class="menu-item-description">Layered pasta with seasonal vegetables and creamy béchamel sauce.</div>
  `;
  mainCourseSection.appendChild(newMenuItem);
}


document.addEventListener('DOMContentLoaded', function(){
    const rateForm = document.getElementById('rateForm');
    if(!rateForm) return;

    const reviewsList = document.createElement('div');
    reviewsList.id = 'reviews-list';
    reviewsList.style.marginTop = '20px';
    rateForm.parentNode.appendChild(reviewsList);

    rateForm.addEventListener('submit', function(e){
        e.preventDefault();

        const dish = document.getElementById('dish');
        const score = document.getElementById('score');
        const comment = document.getElementById('comment');

        let valid = true;
        const dishRegex = /^[A-Za-z\s]{3,}$/;

       
        rateForm.querySelectorAll('.help-block').forEach(p => p.textContent = '');

        if(!dishRegex.test(dish.value.trim())){
            dish.nextElementSibling.textContent = 'Dish name must contain at least 3 letters';
            valid = false;
        }

        if(score.value === ''){
            score.nextElementSibling.textContent = 'Please select a rating';
            valid = false;
        }

        if(comment.value.trim().length < 10){
            comment.nextElementSibling.textContent = 'Comment must have at least 10 characters';
            valid = false;
        }

        if(valid){
          
            const review = document.createElement('div');
            review.classList.add('review-item');
            review.style.border = '1px solid #ccc';
            review.style.padding = '10px';
            review.style.marginTop = '10px';
            review.style.borderRadius = '5px';
            review.innerHTML = `
                <strong>Dish:</strong> ${dish.value.trim()}<br>
                <strong>Rating:</strong> ${score.value}/10<br>
                <strong>Comment:</strong> ${comment.value.trim()}
            `;
            reviewsList.appendChild(review);

            rateForm.reset();
            rateForm.querySelectorAll('.help-block').forEach(p => p.textContent = '');
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const specialItems = document.querySelectorAll('#features .features-item');

    specialItems.forEach(item => {
        const img = item.querySelector('img');

        item.addEventListener('mouseenter', function() {
            img.style.transform = 'scale(1.1)';
            img.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            img.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
        });

        item.addEventListener('mouseleave', function() {
            img.style.transform = 'scale(1)';
            img.style.boxShadow = 'none';
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    
    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!isDesktop) return; 

    const galleryItems = document.querySelectorAll('#gallery .gallery-item img');
    const hoverImages = [
        'img/slika2.jpg',
        'img/slika3.jpg',
        'img/slika4.jpg',
        'img/slika5.jpg'
    ];

    galleryItems.forEach((img, index) => {
        const originalSrc = img.src;

        img.addEventListener('mouseenter', function() {
            if (hoverImages[index]) img.src = hoverImages[index];
        });

        img.addEventListener('mouseleave', function() {
            img.src = originalSrc;
        });
    });
});



