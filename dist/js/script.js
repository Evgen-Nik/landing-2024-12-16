window.addEventListener('DOMContentLoaded', () => {

    /**
     * menu burger
     */

    const menu = document.querySelector('.menu'),
          link = document.querySelectorAll('.menu__item'),
          burger = document.querySelector('.burger');
          icon = document.getElementById('menu_icon')

    burger.addEventListener('click', () => {
        menu.classList.toggle('active');
        if (icon.src.includes('icons/burger.svg')) {
            icon.src = 'icons/close.svg'
        } else {
            icon.src = 'icons/burger.svg';
        }
    });

    link.forEach(item => {
        item.addEventListener('click', () => {
            menu.classList.remove('active');
            icon.src = 'icons/burger.svg';
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.code === "Escape" && menu.classList.contains('active') && icon.src.includes('icons/close.svg')) {
            menu.classList.remove('active');
            icon.src = 'icons/burger.svg';
        }
    });

    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !burger.contains(e.target)) {
            menu.classList.remove('active');
            icon.src = 'icons/burger.svg';
        }
    });
    


    /**
     * scroll untill section
     */

    document.querySelectorAll('a[href^="#"]').forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
    
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        });
    });



    /**
     * slider
     */

    const slides = document.querySelectorAll('.slider__slide'),
          prev = document.querySelector('.slider__prev'),
          next = document.querySelector('.slider__next'),
          slidesWrapper = document.querySelector('.slider__window'),
          slidesField = document.querySelector('.slider__inner'),
          width = window.getComputedStyle(slidesWrapper).width;

    let slideIndex = 0,
        slidesPerPage = 1,
        offset = 0;

    // if (window.matchMedia("(max-width: 768px)").matches) {
    //     slidesPerPage = 1;
    // } else if (window.matchMedia("(max-width: 992px)").matches) {
    //     slidesPerPage = 2;
    // } else {
    //     slidesPerPage = 3;
    // }

    let startIndex = slideIndex * slidesPerPage;
    let endIndex = Math.min(startIndex + slidesPerPage, slides.length);

    slidesField.style.width = 100 * slides.length / slidesPerPage + '%';

    function deleteNotDigits(str) {
        return +str.replace(/[^\d.]/g, '');
    }

    function nextSlide() {
        if (offset == deleteNotDigits(width) * (Math.ceil(slides.length / slidesPerPage) - 1)){
            offset = 0;
        } else {
            offset += deleteNotDigits(width);
        }
        slidesField.style.transform = `translateX(-${offset}px)`;

        if(endIndex == slides.length) {
            slideIndex = 0;
            startIndex = slideIndex * slidesPerPage;
            endIndex = slidesPerPage;
        } else {
            slideIndex = Math.min(slideIndex + 1, Math.ceil(slides.length / slidesPerPage) - 1);
            startIndex = slideIndex * slidesPerPage;
            endIndex = Math.min(startIndex + slidesPerPage, slides.length);
        }
    }

    function prevSlide() {
        if (offset == 0){
            offset = deleteNotDigits(width) * (Math.ceil(slides.length / slidesPerPage) - 1);
        } else {
            offset -= deleteNotDigits(width);
        }

        slidesField.style.transform = `translateX(-${offset}px)`;

        if(endIndex == slidesPerPage) {
            slideIndex = Math.ceil(slides.length / slidesPerPage) - 1;
            startIndex = slideIndex * slidesPerPage;
            endIndex = slides.length;
        } else {
            slideIndex = Math.max(slideIndex - 1, 0);
            startIndex = slideIndex * slidesPerPage;
            endIndex = Math.min(startIndex + slidesPerPage, slides.length);
        }
    }
    
    let intervalId = null;

    function startAutoScroll() {
        intervalId = setInterval(() => {
            nextSlide();
        }, 5000);
    }

    startAutoScroll();
    
    function stopAutoScroll() {
        clearInterval(intervalId);
    }

    next.addEventListener('click', (e) => {
        e.preventDefault();
        nextSlide();
        clearInterval(intervalId);
        startAutoScroll();
    });

    prev.addEventListener('click', (e) => {
        e.preventDefault();
        prevSlide();
        clearInterval(intervalId);
        startAutoScroll();
    });
    
    slidesWrapper.addEventListener('mouseover', stopAutoScroll);
    slidesWrapper.addEventListener('mouseout', startAutoScroll);



    /**
     * FAQ
     */

    const faqQuestion = document.getElementsByClassName("faq__item");
    const toggleFaqClass = function() {
        // document.querySelectorAll('.faq__item').forEach((item, i) => {
        //     if (item !== this) {
        //         item.classList.remove("active");
        //     }
        // });
        this.classList.contains("active") ? this.classList.remove("active") : this.classList.add("active")
    }
    Array.from(faqQuestion).forEach(function(element) {
        element.addEventListener('click', toggleFaqClass);
    });
});