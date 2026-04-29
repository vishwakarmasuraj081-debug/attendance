// LOGIN FUNCTIONALITY
const loginForm = document.querySelector(".form-box");
const emailInput = document.querySelector('input[type="email"]');
const passwordInput = document.querySelector('input[type="password"]');
const rememberMe = document.querySelector('input[type="checkbox"]');

if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    // Simple validation
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }
    
    if (!email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }
    
    // Store remember me preference
    if (rememberMe.checked) {
      localStorage.setItem("rememberMe", "true");
    }
    
    // Login successful - redirect to dashboard
    window.location.href = "dashboard.html";
  });
}

// SLIDER
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const slider = document.getElementById("slider");

let current = 0;
let startX = 0;

// LOTTIE INSTANCES
const animations = [
  lottie.loadAnimation({
    container: document.getElementById("lottie1"),
    renderer: "svg",
    loop: true,
    autoplay: false,
    path: "https://assets2.lottiefiles.com/packages/lf20_jcikwtux.json"
  }),
  lottie.loadAnimation({
    container: document.getElementById("lottie2"),
    renderer: "svg",
    loop: true,
    autoplay: false,
    path: "https://assets2.lottiefiles.com/packages/lf20_49rdyysj.json"
  }),
  lottie.loadAnimation({
    container: document.getElementById("lottie3"),
    renderer: "svg",
    loop: true,
    autoplay: false,
    path: "https://assets2.lottiefiles.com/packages/lf20_touohxv0.json"
  })
];

// SET SPEED
animations.forEach(anim => anim.setSpeed(0.6));

// SLIDE CONTROL
function showSlide(index) {
  slides.forEach((s, i) => {
    s.classList.remove("active");
    dots[i].classList.remove("active");
    animations[i].pause();
  });

  slides[index].classList.add("active");
  dots[index].classList.add("active");
  animations[index].play();
}

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

setInterval(nextSlide, 4000);

// SWIPE
slider.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", e => {
  let diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? nextSlide() : current--, showSlide(current);
  }
});

// INIT
showSlide(0);