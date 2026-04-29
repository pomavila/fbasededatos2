// JavaScript Document

/*

TemplateMo 600 Prism Flux

https://templatemo.com/tm-600-prism-flux

*/


// Portfolio data for carousel

    const portfolioData = [
    {
        id: 1,
        title: 'Unidad 1',
        description: 'Fundamentos de bases de datos y conceptos básicos.',
        image: 'images/neural-network.jpg',
        tech: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4']
    },
    {
        id: 2,
        title: 'Unidad 2',
        description: 'Modelado de datos y diseño de bases de datos.',
        image: 'images/quantum-cloud.jpg',
        tech: ['Semana 5', 'Semana 6', 'Semana 7', 'Semana 8']
    },
    {
        id: 3,
        title: 'Unidad 3',
        description: 'Consultas SQL y manipulación de datos.',
        image: 'images/blockchain-vault.jpg',
        tech: ['Semana 9', 'Semana 10', 'Semana 11', 'Semana 12']
    },
    {
        id: 4,
        title: 'Unidad 4',
        description: 'Optimización y administración de bases de datos.',
        image: 'images/cyber-defense.jpg',
        tech: ['Semana 13', 'Semana 14', 'Semana 15', 'Semana 16']
    }
    
];

        // Skills data
  
const skillsData = [
  { name: 'MySQL', icon: '🐬', level: 90, category: 'relacional' },
  { name: 'PostgreSQL', icon: '🐘', level: 88, category: 'relacional' },
  { name: 'SQL Server', icon: '🗄️', level: 85, category: 'relacional' },
  { name: 'Oracle DB', icon: '🏛️', level: 83, category: 'relacional' },

  { name: 'MongoDB', icon: '🍃', level: 80, category: 'nosql' },

  { name: 'Azure SQL', icon: '☁️', level: 78, category: 'nube' },
  { name: 'AWS RDS', icon: '🌩️', level: 75, category: 'nube' },

  { name: 'CRUD', icon: '🧱', level: 90, category: 'sql' },
  { name: 'SQL Avanzado', icon: '🧪', level: 85, category: 'sql' },
  { name: 'Índices', icon: '🚀', level: 82, category: 'sql' }
];


        // Scroll to section function
        function scrollToSection(sectionId) {
            const section = document.getElementById(sectionId);
            const header = document.getElementById('header');
            if (section) {
                const headerHeight = header.offsetHeight;
                const targetPosition = section.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }

        // Initialize particles for philosophy section
        function initParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 15;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                // Random horizontal position
                particle.style.left = Math.random() * 100 + '%';
                
                // Start particles at random vertical positions throughout the section
                particle.style.top = Math.random() * 100 + '%';
                
                // Random animation delay for natural movement
                particle.style.animationDelay = Math.random() * 20 + 's';
                
                // Random animation duration for variety
                particle.style.animationDuration = (18 + Math.random() * 8) + 's';
                
                particlesContainer.appendChild(particle);
            }
        }

        // Initialize carousel
        let currentIndex = 0;
        const carousel = document.getElementById('carousel');
        const indicatorsContainer = document.getElementById('indicators');

        function createCarouselItem(data, index) {
            const item = document.createElement('div');
            item.className = 'carousel-item';
            item.dataset.index = index;
            
            const techBadges = data.tech.map(tech => 
                `<span class="tech-badge">${tech}</span>`
            ).join('');
            
            item.innerHTML = `
                <div class="card">
                    <div class="card-number">0${data.id}</div>
                    <div class="card-image">
                        <img src="${data.image}" alt="${data.title}">
                    </div>
                    <h3 class="card-title">${data.title}</h3>
                    <p class="card-description">${data.description}</p>
                    <div class="card-tech">${techBadges}</div>
                    <button class="card-cta" onclick="scrollToSection('stats')">Explorar</button>
                </div>
            `;
            
            return item;
        }

        function initCarousel() {
            // Create carousel items
            portfolioData.forEach((data, index) => {
                const item = createCarouselItem(data, index);
                carousel.appendChild(item);
                
                // Create indicator
                const indicator = document.createElement('div');
                indicator.className = 'indicator';
                if (index === 0) indicator.classList.add('active');
                indicator.dataset.index = index;
                indicator.addEventListener('click', () => goToSlide(index));
                indicatorsContainer.appendChild(indicator);
            });
            
            updateCarousel();
        }

        function updateCarousel() {
            const items = document.querySelectorAll('.carousel-item');
            const indicators = document.querySelectorAll('.indicator');
            const totalItems = items.length;
            const isMobile = window.innerWidth <= 768;
            const isTablet = window.innerWidth <= 1024;
            
            items.forEach((item, index) => {
                // Calculate relative position
                let offset = index - currentIndex;
                
                // Wrap around for continuous rotation
                if (offset > totalItems / 2) {
                    offset -= totalItems;
                } else if (offset < -totalItems / 2) {
                    offset += totalItems;
                }
                
                const absOffset = Math.abs(offset);
                const sign = offset < 0 ? -1 : 1;
                
                // Reset transform
                item.style.transform = '';
                item.style.opacity = '';
                item.style.zIndex = '';
                item.style.transition = 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';
                
                // Adjust spacing based on screen size
                let spacing1 = 400;
                let spacing2 = 600;
                let spacing3 = 750;
                
                if (isMobile) {
                    spacing1 = 280;  // Was 400, now 100px closer
                    spacing2 = 420;  // Was 600, now 180px closer
                    spacing3 = 550;  // Was 750, now 200px closer
                } else if (isTablet) {
                    spacing1 = 340;
                    spacing2 = 520;
                    spacing3 = 650;
                }
                
                if (absOffset === 0) {
                    // Center item
                    item.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
                    item.style.opacity = '1';
                    item.style.zIndex = '10';
                } else if (absOffset === 1) {
                    // Side items
                    const translateX = sign * spacing1;
                    const rotation = isMobile ? 25 : 30;
                    const scale = isMobile ? 0.88 : 0.85;
                    item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-200px) rotateY(${-sign * rotation}deg) scale(${scale})`;
                    item.style.opacity = '0.8';
                    item.style.zIndex = '5';
                } else if (absOffset === 2) {
                    // Further side items
                    const translateX = sign * spacing2;
                    const rotation = isMobile ? 35 : 40;
                    const scale = isMobile ? 0.75 : 0.7;
                    item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-350px) rotateY(${-sign * rotation}deg) scale(${scale})`;
                    item.style.opacity = '0.5';
                    item.style.zIndex = '3';
                } else if (absOffset === 3) {
                    // Even further items
                    const translateX = sign * spacing3;
                    const rotation = isMobile ? 40 : 45;
                    const scale = isMobile ? 0.65 : 0.6;
                    item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-450px) rotateY(${-sign * rotation}deg) scale(${scale})`;
                    item.style.opacity = '0.3';
                    item.style.zIndex = '2';
                } else {
                    // Hidden items (behind)
                    item.style.transform = 'translate(-50%, -50%) translateZ(-500px) scale(0.5)';
                    item.style.opacity = '0';
                    item.style.zIndex = '1';
                }
            });
            
            // Update indicators
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentIndex);
            });
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % portfolioData.length;
            updateCarousel();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + portfolioData.length) % portfolioData.length;
            updateCarousel();
        }

        function goToSlide(index) {
            currentIndex = index;
            updateCarousel();
        }

        // Initialize hexagonal skills grid
        function initSkillsGrid() {
            const skillsGrid = document.getElementById('skillsGrid');
            const categoryTabs = document.querySelectorAll('.category-tab');
            
            function displaySkills(category = 'all') {
                skillsGrid.innerHTML = '';
                
                const filteredSkills = category === 'all' 
                    ? skillsData 
                    : skillsData.filter(skill => skill.category === category);
                
                filteredSkills.forEach((skill, index) => {
                    const hexagon = document.createElement('div');
                    hexagon.className = 'skill-hexagon';
                    hexagon.style.animationDelay = `${index * 0.1}s`;
                    
                    hexagon.innerHTML = `
                        <div class="hexagon-inner">
                            <div class="hexagon-content">
                                <div class="skill-icon-hex">${skill.icon}</div>
                                <div class="skill-name-hex">${skill.name}</div>
                                <div class="skill-level">
                                    <div class="skill-level-fill" style="width: ${skill.level}%"></div>
                                </div>
                                <div class="skill-percentage-hex">${skill.level}%</div>
                            </div>
                        </div>
                    `;
                    
                    skillsGrid.appendChild(hexagon);
                });
            }
            
            categoryTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    categoryTabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    displaySkills(tab.dataset.category);
                });
            });
            
            displaySkills();
        }

        // Event listeners
        document.getElementById('nextBtn').addEventListener('click', nextSlide);
        document.getElementById('prevBtn').addEventListener('click', prevSlide);

        // Auto-rotate carousel
        setInterval(nextSlide, 5000);

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        });

        // Update carousel on window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                updateCarousel();
            }, 250);
        });

        // Initialize on load
        initCarousel();
        initSkillsGrid();
        initParticles();

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');

        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Header scroll effect
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Smooth scrolling and active navigation
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    navMenu.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            });
        });

        // Update active navigation on scroll
        function updateActiveNav() {
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        const href = link.getAttribute('href').substring(1);
                        if (href === sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        window.addEventListener('scroll', updateActiveNav);

        // Animated counter for stats
        function animateCounter(element) {
            const target = parseInt(element.dataset.target);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const counter = setInterval(() => {
                current += step;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(counter);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        }

        // Intersection Observer for stats animation
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(number => {
                        if (!number.classList.contains('animated')) {
                            number.classList.add('animated');
                            animateCounter(number);
                        }
                    });
                }
            });
        }, observerOptions);

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            observer.observe(statsSection);
        }


// LOGIN
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');

  activarModoAdmin();   // 👑 muestra botones si ya era admin
  verificarSesion();    // 🔐 muestra botón logout si ya estaba logueado

  if (!loginForm) return;

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const usuario = document.getElementById('usuario')?.value.trim();
    const password = document.getElementById('password')?.value.trim();
    const msg = document.getElementById('loginMsg');

    if (!usuario || !password) {
      msg.textContent = '⚠️ Completa todos los campos';
      msg.style.color = 'orange';
      return;
    }

    if (usuario === 'admin' && password === 'admin123') {
      localStorage.setItem('usuario', usuario);
      localStorage.setItem('rol', 'ADMIN');

      msg.textContent = '✅ Sesión iniciada como ADMIN';
      msg.style.color = 'green';
      document.getElementById('stats').scrollIntoView({ behavior: 'smooth' });


      activarModoAdmin();   // 👑 activa botones
      verificarSesion();    // 🔐 muestra logout
    } 
    else if (usuario === 'user' && password === 'user123') {
      localStorage.setItem('usuario', usuario);
      localStorage.setItem('rol', 'USUARIO');

      msg.textContent = '✅ Sesión iniciada como USUARIO';
      msg.style.color = 'green';

      verificarSesion();    // 🔐 muestra logout
      document.getElementById('stats').scrollIntoView({ behavior: 'smooth' });
    } 
    else {
      msg.textContent = '❌ Credenciales incorrectas';
      msg.style.color = 'red';
    }
  });
});


// LOADING SCREEN
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');

  if (!loader) return;

  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1500);
});


// PARALLAX (optimizado)
window.addEventListener('scroll', () => {
  const parallax = document.querySelector('.hero');
  if (!parallax) return;

  const scrolled = window.scrollY;
  parallax.style.transform = `translateY(${scrolled * 0.3}px)`; // más suave
});


// =========================
// DESCARGAS PROTEGIDAS
// =========================
function descargarsemana1bd() {
  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    alert('⚠️ Debes iniciar sesión');
    return;
  }

  window.location.href = "docs/semana1bd.pdf";
}

function descargarsemana2bd() {
  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    alert('⚠️ Debes iniciar sesión');
    return;
  }

  window.location.href = "docs/semana2bd.pdf";
}
function descargarsemana3bd() {
  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    alert('⚠️ Debes iniciar sesión');
    return;
  }

  window.location.href = "docs/semana3bd.pdf";
}

// =========================
// FUNCIONES ADMIN
// =========================
function guardarPDF(e) {
  e.stopPropagation();

  const file = document.getElementById('fileSemana1').files[0];

  if (!file) {
    alert('⚠️ Selecciona un PDF');
    return;
  }

  alert('📥 PDF guardado');
}

function editarPDF(e) {
  e.stopPropagation();

  const file = document.getElementById('fileSemana1').files[0];

  if (!file) {
    alert('⚠️ Selecciona un nuevo PDF');
    return;
  }

  alert('✏️ PDF actualizado');
}

function eliminarPDF(e) {
  e.stopPropagation();

  if (confirm('¿Eliminar PDF?')) {
    alert('🗑️ PDF eliminado');
  }
}
function logout() {
  localStorage.clear();
  location.reload();
}

document.getElementById('fileSemana1').addEventListener('change', function() {
  const fileName = this.files[0]?.name || "Ningún archivo seleccionado";
  document.getElementById('fileName').textContent = fileName;
});


function verificarSesion() {
  const usuario = localStorage.getItem('usuario');
  const btnLogout = document.getElementById('btnLogout');
  const btnLogin = document.getElementById('btnLogin');

  if (usuario) {
    if (btnLogout) btnLogout.style.display = 'block';
    if (btnLogin) btnLogin.style.display = 'none';
  } else {
    if (btnLogout) btnLogout.style.display = 'none';
    if (btnLogin) btnLogin.style.display = 'block';
  }
}

function activarModoAdmin() {
  const rol = localStorage.getItem('rol');

  if (rol === 'ADMIN') {
    document.querySelectorAll('.admin-panel').forEach(panel => {
      panel.style.display = 'block';
    });
  }
}
document.addEventListener('DOMContentLoaded', () => {
  for (let i = 1; i <= 4; i++) {
    const input = document.getElementById(`fileSemana${i}`);
    const fileName = document.getElementById(`fileName${i}`);

    if (!input || !fileName) continue;

    input.addEventListener('change', function () {
      if (this.files && this.files.length > 0) {
        fileName.textContent = this.files[0].name;
      } else {
        fileName.textContent = 'Ningún archivo seleccionado';
      }
    });
  }
});
