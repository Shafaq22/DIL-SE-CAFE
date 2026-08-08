/* ==========================================================================
   Dil se cafe - Direct WhatsApp Availability Check Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Menu Data Definition
  const menuItems = [
    {
      id: 1,
      title: "KitKat Bowl Cake",
      category: "desserts",
      price: 149,
      badge: "⭐ Fan Favorite",
      desc: "Our famous signature dessert! Fresh sponge cake loaded in a bowl with crushed KitKat bars, chocolate fudge & a scoop of vanilla ice cream.",
      img: "images/kitkat_bowl_cake.jpg"
    },
    {
      id: 2,
      title: "Cheesy Paneer Kurkure Bites",
      category: "snacks",
      price: 129,
      badge: "Crispy Delight",
      desc: "Fresh paneer cubes coated in crunchy spice mix, fried golden brown and served with tomato ketchup & mint mayo dip.",
      img: "images/paneer_kurkure.jpg"
    },
    {
      id: 3,
      title: "Loaded Masala Fries",
      category: "budget",
      price: 89,
      badge: "Under ₹99",
      desc: "Hand-cut crispy golden fries stacked high, tossed in secret local Hyderabadi masala spice blend with dips.",
      img: "images/masala_fries.jpg"
    },
    {
      id: 4,
      title: "Cheese Corn Garlic Toast",
      category: "budget",
      price: 99,
      badge: "Under ₹99",
      desc: "Crispy grilled sourdough bread smothered in herb garlic butter, sweet corn, and molten mozzarella cheese.",
      img: "images/corn_garlic_toast.jpg"
    },
    {
      id: 5,
      title: "Classic Cold Coffee w/ Ice Cream",
      category: "coffee",
      price: 109,
      badge: "Bestseller",
      desc: "Rich blended espresso shake crowned with whipped cream swirl, cocoa sprinkles, and chocolate drizzle.",
      img: "images/cold_coffee.jpg"
    },
    {
      id: 6,
      title: "Caramel KitKat Shake",
      category: "beverages",
      price: 129,
      badge: "Thick & Creamy",
      desc: "Creamy chocolate milkshake blended with crushed KitKat bars, dark chocolate swirl drip, & salted caramel drizzle.",
      img: "images/kitkat_shake.jpg"
    },
    {
      id: 7,
      title: "Fudge Brownie w/ Ice Cream",
      category: "desserts",
      price: 139,
      badge: "House Special",
      desc: "Warm gooey chocolate brownie topped with a scoop of rich vanilla ice cream and warm chocolate fudge glaze.",
      img: "images/story_brownie.png"
    },
    {
      id: 8,
      title: "Hand-Crafted Cheese Pizza",
      category: "snacks",
      price: 169,
      badge: "Cheesy Goodness",
      desc: "Freshly baked thin-crust pizza loaded with mozzarella cheese, bell peppers, black olives, and Italian herbs.",
      img: "images/story_pizza.png"
    },
    {
      id: 9,
      title: "Chocolate Marbled Waffle",
      category: "desserts",
      price: 129,
      badge: "Must Try",
      desc: "Crispy freshly ironed waffle drizzled with double swirl white and milk chocolate ganache.",
      img: "images/story_waffle.png"
    },
    {
      id: 10,
      title: "Dil Se Irani Chai & Osmania",
      category: "budget",
      price: 49,
      badge: "Hyderabadi Soul",
      desc: "Authentic Hyderabadi spiced milk tea slow-brewed to perfection, served with 2 classic buttery Osmania biscuits.",
      img: "images/signature_coffee.jpg"
    },
    {
      id: 11,
      title: "Signature Hazelnut Cold Brew",
      category: "coffee",
      price: 119,
      badge: "Artisanal",
      desc: "12-hour slow steeped dark roast espresso poured over ice with velvety roasted hazelnut foam.",
      img: "images/signature_coffee.jpg"
    },
    {
      id: 12,
      title: "Peach Iced Tea Dil-Se",
      category: "beverages",
      price: 79,
      badge: "Refreshing",
      desc: "Freshly brewed black iced tea infused with juicy peach nectar, lemon slice, and garden mint.",
      img: "images/signature_coffee.jpg"
    }
  ];

  let currentCategory = 'all';
  let searchQuery = '';
  let mouseX = 0, mouseY = 0;

  // DOM Elements
  const menuGrid = document.getElementById('menuGrid');
  const menuSearchInput = document.getElementById('menuSearchInput');
  const categoryPills = document.getElementById('categoryPills');

  const reviewModal = document.getElementById('reviewModal');
  const openReviewModalBtn = document.getElementById('openReviewModalBtn');
  const closeReviewModalBtn = document.getElementById('closeReviewModalBtn');
  const reviewForm = document.getElementById('reviewForm');
  const reviewsMarqueeTrack = document.getElementById('reviewsMarqueeTrack');

  const navbar = document.getElementById('navbar');
  const liveStatusBadge = document.getElementById('liveStatusBadge');
  const copyAddressBtn = document.getElementById('copyAddressBtn');

  // Mouse Parallax Track
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Check Open / Closed Status
  function updateBusinessStatus() {
    const now = new Date();
    const currentHour = now.getHours();
    if (currentHour >= 12 && currentHour < 23) {
      liveStatusBadge.className = 'badge badge-open';
      liveStatusBadge.innerHTML = `<span class="dot"></span> Open Now · Closes 11:00 PM`;
    } else {
      liveStatusBadge.className = 'badge badge-gold';
      liveStatusBadge.innerHTML = `<i class="fa-solid fa-moon"></i> Closed Now · Opens 12:00 PM`;
    }
  }
  updateBusinessStatus();

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // Scroll Header Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Render Menu Cards with Direct WhatsApp Availability Check Button
  function renderMenu() {
    const filtered = menuItems.filter(item => {
      const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: var(--text-muted);">
          <i class="fa-solid fa-cookie-bite" style="font-size: 3rem; color: var(--accent-gold); margin-bottom: 16px;"></i>
          <h3>No matching items found</h3>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered.map(item => {
      const availMsg = `Hello Dil Se Cafe! 🍽️\n\nIs this item currently available?\n• ${item.title} - ₹${item.price}\n\nPlease confirm availability. Thank you!`;
      const quickWaUrl = `https://wa.me/917017404162?text=${encodeURIComponent(availMsg)}`;

      return `
        <div class="glass-panel menu-card 3d-tilt" data-id="${item.id}">
          <div class="glare"></div>
          <div class="menu-card-img">
            <img src="${item.img}" alt="${item.title}">
            <span class="menu-card-badge">${item.badge}</span>
          </div>
          <div class="menu-card-content">
            <div class="menu-card-header">
              <div>
                <h3 class="menu-item-title">${item.title}</h3>
                <span class="menu-item-price">₹${item.price}</span>
              </div>
              <a href="${quickWaUrl}" target="_blank" class="quick-wa-btn" title="Check Availability on WhatsApp">
                <i class="fa-brands fa-whatsapp"></i>
              </a>
            </div>
            <p class="menu-item-desc">${item.desc}</p>
            <div class="menu-card-footer">
              <a href="${quickWaUrl}" target="_blank" class="add-cart-btn" style="width: 100%; justify-content: center; text-decoration: none;">
                <i class="fa-brands fa-whatsapp"></i> Check Availability on WhatsApp
              </a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    bind3DTiltEvents();
  }

  // Filter Pills
  categoryPills.addEventListener('click', (e) => {
    if (e.target.classList.contains('pill-btn')) {
      document.querySelectorAll('.pill-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      currentCategory = e.target.getAttribute('data-category');
      renderMenu();
    }
  });

  menuSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  // Write Review Modal
  openReviewModalBtn.addEventListener('click', () => reviewModal.classList.add('active'));
  closeReviewModalBtn.addEventListener('click', () => reviewModal.classList.remove('active'));
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('revName').value;
    const rating = parseInt(document.getElementById('revRating').value);
    const text = document.getElementById('revText').value;

    const starsHtml = '<i class="fa-solid fa-star"></i>'.repeat(rating);
    const initial = name.charAt(0).toUpperCase();

    const newCard = document.createElement('div');
    newCard.className = 'review-card-marquee 3d-tilt';
    newCard.innerHTML = `
      <span class="review-badge-price">₹1–200</span>
      <div class="review-stars">${starsHtml}</div>
      <p class="review-text">"${text}"</p>
      <div class="reviewer">
        <div class="reviewer-avatar">${initial}</div>
        <div class="reviewer-info"><h5>${name}</h5><p>Verified Customer · Just now</p></div>
      </div>
    `;

    if (reviewsMarqueeTrack) {
      reviewsMarqueeTrack.prepend(newCard);
      bind3DTiltEvents();
    }

    reviewModal.classList.remove('active');
    reviewForm.reset();
    showToast('Thank you! Your review has been added to our live floating stream.');
  });

  // Copy Address
  copyAddressBtn.addEventListener('click', () => {
    navigator.clipboard.writeText("Doshi Towers, Urdu Galli, Avanti Nagar, Himayatnagar, Hyderabad, Telangana 500029")
      .then(() => showToast('Address copied to clipboard!'));
  });

  // Toast System
  function showToast(message) {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check gold-text"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // 3D Tilt Engine
  function bind3DTiltEvents() {
    const cards = document.querySelectorAll('.3d-tilt');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -((y - centerY) / centerY) * 12;
        const rotateY = ((x - centerX) / centerX) * 12;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        
        const glare = card.querySelector('.glare');
        if (glare) {
          const glareX = (x / rect.width) * 100;
          const glareY = (y / rect.height) * 100;
          glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22), transparent 70%)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      });
    });
  }

  // THREE.JS SCENE 1: Fixed 3D WebGL Background Atmosphere
  function initBg3DScene() {
    const canvas = document.getElementById('bg3dCanvas');
    if (!canvas || !window.THREE) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const particleCount = 120;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xe2b773,
      size: 0.35,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    const beanGroup = new THREE.Group();
    const beanGeo = new THREE.SphereGeometry(0.8, 16, 16);
    beanGeo.scale(1, 1.4, 0.7);

    const beanMat = new THREE.MeshPhongMaterial({
      color: 0x3d2319,
      shininess: 40,
      specular: 0x885533
    });

    const beans = [];
    for (let b = 0; b < 12; b++) {
      const mesh = new THREE.Mesh(beanGeo, beanMat);
      mesh.position.set((Math.random() - 0.5) * 50, (Math.random() - 0.5) * 50, (Math.random() - 0.5) * 20);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      mesh.userData = {
        rotX: (Math.random() - 0.5) * 0.01,
        rotY: (Math.random() - 0.5) * 0.01
      };
      beans.push(mesh);
      beanGroup.add(mesh);
    }
    scene.add(beanGroup);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xe2b773, 1.5, 100);
    pointLight.position.set(10, 10, 20);
    scene.add(pointLight);

    function animate() {
      requestAnimationFrame(animate);
      camera.position.x += (mouseX * 3 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 3 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      particleSystem.rotation.y += 0.0005;
      beans.forEach(bean => {
        bean.rotation.x += bean.userData.rotX;
        bean.rotation.y += bean.userData.rotY;
      });

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  // Initialize
  renderMenu();
  bind3DTiltEvents();
  initBg3DScene();
});
