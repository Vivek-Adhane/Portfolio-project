const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const form = document.getElementById('contactForm');
const messageBox = document.getElementById('messageBox');

form.addEventListener('submit', function(e){

    e.preventDefault();

    const name =
        document.getElementById('name').value.trim();

    const email =
        document.getElementById('email').value.trim();

    const message =
        document.getElementById('message').value.trim();

    if(name === '' || email === '' || message === ''){

        messageBox.style.color = 'red';

        messageBox.textContent =
            'Please fill all fields';

        return;
    }

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!pattern.test(email)){

        messageBox.style.color = 'red';

        messageBox.textContent =
            'Enter valid email';

        return;
    }

    messageBox.style.color = 'lightgreen';

    messageBox.textContent =
        'Message sent successfully';

    form.reset();
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });

});

const hiddenElements =
    document.querySelectorAll('section');

hiddenElements.forEach(el => {

    el.classList.add('hidden');

    observer.observe(el);

});