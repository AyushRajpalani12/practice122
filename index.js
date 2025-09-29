// ======================
// Hamburger Menu Toggle
// ======================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// ======================
// Dropdown Toggle (Mobile Only)
// ======================
document.querySelectorAll(".dropdown > a").forEach(drop => {
  drop.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      drop.parentElement.classList.toggle("open");
    }
  });
});

// ======================
// Scroll Effect for Header
// ======================
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ======================
// Explore Cards Animation on Click
// ======================
// document.addEventListener('DOMContentLoaded', () => {
//   const exploreSection = document.querySelector('.explore-section');
//   const exploreCards = document.querySelectorAll('.card');

//   exploreSection.addEventListener('click', () => {
//     if (!exploreCards[0].classList.contains('is-visible')) {
//       exploreCards.forEach((card, index) => {
//         setTimeout(() => {
//           card.classList.add('is-visible');
//         }, index * 200); // delay for stagger effect
//       });
//     }
//   });
// });
document.addEventListener('DOMContentLoaded', () => {
    const careerCards = document.querySelectorAll('.career-card');

    careerCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove the 'is-active' class from all other cards
            careerCards.forEach(otherCard => {
                otherCard.classList.remove('is-active');
            });
            // Add the 'is-active' class to the clicked card
            card.classList.add('is-active');
        });
    });
});

// ======================
// Animate cards when Explore Section is in view
// ======================
const cards = document.querySelectorAll(".slide-left");

const observerCards = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach((card) => {
  observerCards.observe(card);
});

// ======================
// Hero Slider (Auto + Animated Text)
// ======================
const slides = document.querySelectorAll(".hero-slider .slide");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    slide.style.opacity = (i === index) ? "1" : "0";
    slide.style.zIndex = (i === index) ? "1" : "0";
  });

  slides[index].classList.add("active");
}

function autoSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

showSlide(currentSlide);
setInterval(autoSlide, 2000);

// ======================
// Mentorship Card (Tabs + Animation)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const card = document.getElementById("mentorship-card");
  const tabs = document.querySelectorAll(".tab-btn");

  const programImg = document.getElementById("program-img");
  const programBadge = document.getElementById("program-badge");
  const programTitle = document.getElementById("program-title");
  const programDesc = document.getElementById("program-desc");
  const programFeatures = document.getElementById("program-features");
  const programProjects = document.getElementById("program-projects");
  const programDuration = document.getElementById("program-duration");
  const programSalary = document.getElementById("program-salary");

  // 🔥 All programs data
  const programs = {
    digital: {
      img: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExOW8wZ2IzZThtc2RqbjNlZDRudDM4M3pwZ2Q5ODEzdGI2Z21ycnJkZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/gHiRWOaXGGHOY5w6f3/giphy.gif",
      badge: "AI Powered",
      title: "Digital Marketing Mentorship Program",
      desc: "Join the best online digital marketing course in India by WsCube Tech. Become a digital marketer with our comprehensive program...",
      features: [
        "📘 100% Placement Assistance",
        "🤖 AI-Powered curriculum",
        "📊 Real world case studies"
      ],
      projects: [
        "https://upload.wikimedia.org/wikipedia/commons/0/0b/Nykaa_logo.png",
        "https://upload.wikimedia.org/wikipedia/commons/c/c5/Upwork-logo.png",
        "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/1/19/Hotstar_logo.png",
        "https://upload.wikimedia.org/wikipedia/commons/7/76/Google_Analytics_Logo.png"
      ],
      duration: "20 Weeks",
      salary: "₹ 12 LPA"
    },
    analytics: {
      img: "./images/data for mentoir.gif",
      badge: "Industry Ready",
      title: "Data Analytics Mentorship Program",
      desc: "Master Excel, SQL, Power BI, and advanced analytics tools with real-time projects and hands-on mentorship.",
      features: [
        "📊 Live Projects",
        "📈 Advanced BI Tools",
        "📘 Placement Assistance"
      ],
      projects: [
        "https://upload.wikimedia.org/wikipedia/commons/0/09/Netflix_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/5/51/Amazon_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/5/56/Microsoft_logo.svg"
      ],
      duration: "24 Weeks",
      salary: "₹ 14 LPA"
    },
    webdev: {
      img: "./images/web of mentor.gif",
      
      badge: "Full Stack",
      title: "Web Development Mentorship Program",
      desc: "Become a professional web developer with hands-on projects in HTML, CSS, JavaScript, React, and Node.js.",
      features: [
        "💻 Frontend + Backend",
        "⚡ Live Coding Practice",
        "📘 Placement Assistance"
      ],
      projects: [
        "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/4/47/Php_logo.svg"
      ],
      duration: "28 Weeks",
      salary: "₹ 15 LPA"
    },
    cyber: {
      img: "./images/cuber of mentor.gif",
      badge: "Security Expert",
      title: "Cyber Security Mentorship Program",
      desc: "Learn ethical hacking, penetration testing, and cyber defense with industry experts.",
      features: [
        "🛡️ Ethical Hacking",
        "🔒 Penetration Testing",
        "📘 Real-time Simulations"
      ],
      projects: [
        "https://upload.wikimedia.org/wikipedia/commons/9/96/Kali_Linux_2.0_wordmark.svg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d3/Ubuntu_logo.svg"
      ],
      duration: "22 Weeks",
      salary: "₹ 13 LPA"
    },
    appdev: {
      img: "./images/app of mentor.gif",
      badge: "Mobile Expert",
      title: "App Development Mentorship Program",
      desc: "Build Android and iOS apps with Flutter, React Native, and native development techniques.",
      features: [
        "📱 Cross-Platform Apps",
        "⚡ Hands-on Projects",
        "📘 Placement Assistance"
      ],
      projects: [
        "https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png",
        "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d5/Android_robot.svg"
      ],
      duration: "26 Weeks",
      salary: "₹ 16 LPA"
    }
  };

  // 🔄 Alternate side tracking
  let toggleSide = true; // true = left, false = right

  // Tabs click
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Active tab style
      tabs.forEach(btn => btn.classList.remove("active"));
      tab.classList.add("active");

      const programKey = tab.getAttribute("data-program");
      const program = programs[programKey];

      // Remove old animations
      card.classList.remove("show", "slide-left", "slide-right");

      // Update content after short delay
      setTimeout(() => {
        programImg.src = program.img;
        programBadge.textContent = program.badge;
        programTitle.textContent = program.title;
        programDesc.textContent = program.desc;
        programFeatures.innerHTML = program.features.map(f => `<span>${f}</span>`).join("");
        programProjects.innerHTML = program.projects.map(p => `<img src="${p}" alt="project">`).join("");
        programDuration.textContent = program.duration;
        programSalary.textContent = program.salary;

        // Apply alternating class
        if (toggleSide) {
          card.classList.add("slide-left");
        } else {
          card.classList.add("slide-right");
        }

        // Trigger animation
        void card.offsetWidth; 
        card.classList.add("show");

        // Flip side for next click
        toggleSide = !toggleSide;
      }, 150);
    });
  });

  // Initial slide-in on scroll
  const observerMentorship = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          card.classList.add("slide-left", "show");
          observerMentorship.unobserve(card);
        }
      });
    },
    { threshold: 0.3 }
  );

  observerMentorship.observe(card);
});
// career
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animated-element');

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the class to make the element visible
                entry.target.classList.add('is-visible');
                
                // Stop observing the element once it's visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe each element
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// our hiring paartner
document.addEventListener('DOMContentLoaded', () => {
    const animatedPartners = document.querySelectorAll('.animated-partner');

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get the index to apply a staggered delay
                const index = Array.from(animatedPartners).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, index * 75); // Staggered delay: 75ms for each logo

                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    // Observe each partner logo
    animatedPartners.forEach(logo => {
        observer.observe(logo);
    });
});
// founder message

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animated-element');

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Apply a staggered delay specifically for mentor cards
                if (entry.target.classList.contains('from-bottom-staggered')) {
                    const mentorCards = Array.from(document.querySelectorAll('.from-bottom-staggered'));
                    const index = mentorCards.indexOf(entry.target);
                    setTimeout(() => {
                        entry.target.classList.add('is-visible');
                    }, index * 100); // 100ms delay between each mentor card
                } else {
                    // For other animated elements, just add the class
                    entry.target.classList.add('is-visible');
                }
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
});


// ======================
// Course Cards Animation on Scroll
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const courseCards = document.querySelectorAll(".course-card");

   // Alternate left/right classes
  courseCards.forEach((card, index) => {
    if (index % 2 === 0) {
      card.classList.add("slide-left");
    } else {
      card.classList.add("slide-right");
    }
  });
  const courseObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        courseObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6});

  courseCards.forEach((card) => courseObserver.observe(card));
});
// testmonial 
const testimonialCards = document.querySelectorAll('.testimonial-card');
const modal = document.getElementById('videoModal');
const videoContainer = document.getElementById('videoContainer');
const closeModal = document.getElementById('closeModal');

testimonialCards.forEach(card => {
  const playBtn = card.querySelector('.play-btn');
  const src = card.dataset.video;

  playBtn.addEventListener('click', () => {
    videoContainer.innerHTML = ''; // clear previous video
    const video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.style.width = '100%';
    video.style.height = '100%';
    videoContainer.appendChild(video);
    modal.style.display = 'flex';
  });
});

closeModal.addEventListener('click', () => {
  videoContainer.innerHTML = ''; 
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
  if(e.target === modal){
    videoContainer.innerHTML = '';
    modal.style.display = 'none';
  }
});
// contact
// Toggle active button in "I'm interested in..." options
const optionButtons = document.querySelectorAll(".options button");

optionButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    optionButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Scroll Animation for Contact Section
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".contact-section");
  const info = document.querySelector(".contact-info");
  const form = document.querySelector(".contact-form");

  function revealOnScroll() {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerBottom = window.innerHeight * 0.85;

    if (sectionTop < triggerBottom) {
      section.classList.add("show");
      info.classList.add("show");
      form.classList.add("show");
      window.removeEventListener("scroll", revealOnScroll);
    }
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Run once on load in case already visible
});

