// slide სლაიდები

const slides = document.querySelectorAll('.slide');
let currentSlideIndex = 0;


function showSlide(currentSlideIndex){

    if(currentSlideIndex >= slides.length){
        currentSlideIndex = 0;
    } else if(currentSlideIndex < 0){
        currentSlideIndex = slides.length - 1 ;
    }

    slides.forEach(slide => {
        slide.classList.remove('active-slide');
    })

    slides[currentSlideIndex].classList.add('active-slide');
}

function nextSlide(){
    currentSlideIndex++;
    showSlide(currentSlideIndex);
}

function prevSlide(){
    currentSlideIndex--;
    showSlide(currentSlideIndex);
}

showSlide(0);
setInterval(nextSlide, 3000);