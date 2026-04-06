
const SITE_PASSWORD = "RASANOTOPO26BR";
const SUCCESS_DELAY = 2200;
const MAX_FAILED_ATTEMPTS = 10;
const LOCKOUT_MS = 30000;

const products = [
  {
    id: 1,
    name: "Camisa Boxy | CheGuevara",
    price: 99.99,
    badge: "street",
    colors: {
      preto: {
        cover: "assets/cheguevara-preto-1.png",
        gallery: [
          "assets/cheguevara-preto-1.png",
          "assets/cheguevara-preto-2.png",
          "assets/cheguevara-preto-3.png",
          "assets/cheguevara-preto-4.png",
          "assets/cheguevara-preto-5.png",
          "assets/cheguevara-preto-7.png",
          "assets/cheguevara-preto-8.png",
          "assets/cheguevara-preto-9.png"
        ]
      },
      branco: {
        cover: "assets/cheguevara-branco-1.png",
        gallery: [
          "assets/cheguevara-branco-1.png",
          "assets/cheguevara-branco-2.png",
          "assets/cheguevara-branco-3.png",
          "assets/cheguevara-branco-4.png",
          "assets/cheguevara-branco-5.png",
          "assets/cheguevara-branco-6.png",
          "assets/cheguevara-branco-7.png"
        ]
      }
    },
    bullets: [
      "Camisa boxy com presença forte e leitura street.",
      "Malha fio 30.1 com proposta urbana e visual pesado.",
      "Peça pensada para compor look reto, solto e atual."
    ],
    description: `
      <p><strong>Descrição:</strong> Camisa branca e preta, proposta streetwear, malha fio 30.1, modelagem boxy.</p>
      <p><strong>Preço:</strong> R$ 99,99</p>
    `
  },
  {
    id: 2,
    name: "Camisa Boxy | Bahia",
    price: 99.99,
    badge: "street",
    colors: {
      preto: {
        cover: "assets/bahia-preto-1.png",
        gallery: [
          "assets/bahia-preto-1.png",
          "assets/bahia-preto-2.png",
          "assets/bahia-preto-3.png",
          "assets/bahia-preto-4.png",
          "assets/bahia-preto-5.png",
          "assets/bahia-preto-6.png",
          "assets/bahia-preto-7.png"
        ]
      },
      branco: {
        cover: "assets/bahia-branco-1.png",
        gallery: [
          "assets/bahia-branco-1.png",
          "assets/bahia-branco-2.png",
          "assets/bahia-branco-3.png",
          "assets/bahia-branco-4.png",
          "assets/bahia-branco-5.png",
          "assets/bahia-branco-6.png"
        ]
      }
    },
    bullets: [
      "Camisa boxy branca e preta com cara de rua.",
      "Malha fio 30.1 com caimento encorpado e limpo.",
      "Visual street forte para campanha, feed e drop."
    ],
    description: `
      <p><strong>Descrição:</strong> Camisa branca e preta, proposta streetwear, malha fio 30.1, modelagem boxy.</p>
      <p><strong>Preço:</strong> R$ 99,99</p>
    `
  },
  {
    id: 3,
    name: "Camisa Boxy | SWAG DAY",
    price: 99.99,
    badge: "street",
    colors: {
      preto: {
        cover: "assets/swagday-preto-1.png",
        gallery: [
          "assets/swagday-preto-1.png",
          "assets/swagday-preto-2.png",
          "assets/swagday-preto-3.png",
          "assets/swagday-preto-4.png",
          "assets/swagday-preto-5.png",
          "assets/swagday-preto-6.png"
        ]
      },
      branco: {
        cover: "assets/swagday-branco-1.png",
        gallery: [
          "assets/swagday-branco-1.png",
          "assets/swagday-branco-2.png",
          "assets/swagday-branco-3.png",
          "assets/swagday-branco-4.png",
          "assets/swagday-branco-5.png",
          "assets/swagday-branco-6.png",
          "assets/swagday-branco-7.png"
        ]
      }
    },
    bullets: [
      "Camisa boxy branca e preta com apelo street mais direto.",
      "Malha fio 30.1 e caimento boxy para visual solto.",
      "Pensada para parecer peça de drop, não camisa comum."
    ],
    description: `
      <p><strong>Descrição:</strong> Camisa branca e preta, proposta streetwear, malha fio 30.1, modelagem boxy.</p>
      <p><strong>Preço:</strong> R$ 99,99</p>
    `
  }
];

const state = {
  cart: [],
  selectedProduct: null,
  selectedQty: 1,
  currentTheme: localStorage.getItem("rasa-theme") || "dark",
  failedAttempts: Number(localStorage.getItem("rasa-failed-attempts") || 0),
  lockoutUntil: Number(localStorage.getItem("rasa-lockout-until") || 0),
  currentGallery: [],
  currentGalleryIndex: 0,
  currentBannerIndex: 0
};

const htmlRoot = document.documentElement;
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("passwordInput");
const gateMessage = document.getElementById("gateMessage");
const passwordGate = document.getElementById("passwordGate");
const gateCard = document.getElementById("gateCard");
const gateLockScreen = document.getElementById("gateLockScreen");
const lockCountdownText = document.getElementById("lockCountdownText");
const app = document.getElementById("app");
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const catalogView = document.getElementById("catalogView");
const detailView = document.getElementById("detailView");
const detailName = document.getElementById("detailName");
const detailPrice = document.getElementById("detailPrice");
const detailBullets = document.getElementById("detailBullets");
const detailDescription = document.getElementById("detailDescription");
const detailMainImage = document.getElementById("detailMainImage");
const detailThumbs = document.getElementById("detailThumbs");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");
const detailAddToCart = document.getElementById("detailAddToCart");
const colorSelect = document.getElementById("colorSelect");
const sizeSelect = document.getElementById("sizeSelect");
const qtyMinus = document.getElementById("qtyMinus");
const qtyPlus = document.getElementById("qtyPlus");
const qtyValue = document.getElementById("qtyValue");
const backToCatalog = document.getElementById("backToCatalog");
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const brandHome = document.getElementById("brandHome");
const themeLogos = document.querySelectorAll(".theme-logo");
const openGameButton = document.getElementById("openGameButton");
const closeGameButton = document.getElementById("closeGameButton");
const closeGameBackdrop = document.getElementById("closeGameBackdrop");
const gameModal = document.getElementById("gameModal");
const runnerCanvas = document.getElementById("runnerCanvas");
const gameStatus = document.getElementById("gameStatus");
const gameScore = document.getElementById("gameScore");

let lockTimer = null;
let gameRunning = false;
let gameStarted = false;
let gameOver = false;
let animationFrameId = null;
let lastTime = 0;
let score = 0;
let spawnTimer = 0;
let speed = 380;

const runnerState = {
  x: 110,
  y: 0,
  width: 54,
  height: 44,
  velocityY: 0,
  gravity: 1850,
  jumpForce: -700,
  grounded: true,
  obstacles: [],
  groundY: 240
};

function money(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function saveSecurityState() {
  localStorage.setItem("rasa-failed-attempts", String(state.failedAttempts));
  localStorage.setItem("rasa-lockout-until", String(state.lockoutUntil));
}

function setTheme(theme) {
  state.currentTheme = theme;
  htmlRoot.setAttribute("data-theme", theme);
  themeLabel.textContent = theme === "dark" ? "modo claro" : "modo escuro";
  localStorage.setItem("rasa-theme", theme);

  const logoSrc = theme === "light" ? "assets/logo-black.png" : "assets/logo.png";
  themeLogos.forEach(img => {
    img.src = logoSrc;
  });
}

function renderProducts(items) {
  if (!items.length) {
    productGrid.innerHTML = '<div class="glass product-card"><div class="product-meta"><h3 class="product-name">Nenhum item encontrado</h3><p class="product-price">Tente outro termo na busca.</p></div></div>';
    return;
  }

  productGrid.innerHTML = items.map(product => {
    const defaultColor = "preto";
    const cover = product.colors[defaultColor].cover;
    return `
      <article class="product-card glass" data-id="${product.id}">
        <div class="product-frame">
          <img src="${cover}" alt="${product.name}" class="product-image">
        </div>
        <div class="product-meta">
          <div class="card-row">
            <span class="tag">${product.badge}</span>
            <span class="product-price">${money(product.price)}</span>
          </div>
          <h3 class="product-name">${product.name}</h3>
        </div>
      </article>
    `;
  }).join("");

  productGrid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
      openProduct(Number(card.dataset.id));
    });
  });
}



function setCurrentGallery(gallery) {
  state.currentGallery = Array.isArray(gallery) ? gallery : [];
  state.currentGalleryIndex = 0;
}

function updateDetailImageByIndex(index) {
  if (!state.currentGallery.length) return;
  if (index < 0) index = state.currentGallery.length - 1;
  if (index >= state.currentGallery.length) index = 0;
  state.currentGalleryIndex = index;
  detailMainImage.src = state.currentGallery[index];
  detailThumbs.querySelectorAll(".thumb-button").forEach((item, idx) => {
    item.classList.toggle("active", idx === index);
  });
}

function updateCartUrgency() {
  const cartScarcityText = document.getElementById("cartScarcityText");
  if (!cartScarcityText) return;
  if (!state.cart.length) {
    cartScarcityText.textContent = "Peças limitadas — sem garantia de reposição";
    return;
  }
  const names = state.cart.map(item => item.name).join(" ");
  const scarcity = (Array.from(names).reduce((s, c) => s + c.charCodeAt(0), 0) % 5) + 2;
  cartScarcityText.textContent = `Sua seleção está reservada agora — restam cerca de ${scarcity} unidades neste drop`;
}

function initBannerSlider() {
  const slides = document.querySelectorAll(".banner-slide");
  const dots = document.querySelectorAll(".banner-dot");
  const prev = document.getElementById("bannerPrev");
  const next = document.getElementById("bannerNext");
  if (!slides.length) return;

  const showBanner = (index) => {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    state.currentBannerIndex = index;
    slides.forEach((slide, idx) => slide.classList.toggle("active", idx === index));
    dots.forEach((dot, idx) => dot.classList.toggle("active", idx === index));
  };

  prev?.addEventListener("click", () => showBanner(state.currentBannerIndex - 1));
  next?.addEventListener("click", () => showBanner(state.currentBannerIndex + 1));
  dots.forEach((dot, idx) => dot.addEventListener("click", () => showBanner(idx)));

  setInterval(() => {
    showBanner(state.currentBannerIndex + 1);
  }, 4500);
}

function openProduct(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  state.selectedProduct = product;
  state.selectedQty = 1;
  qtyValue.textContent = "1";

  const defaultColor = "preto";
  if (colorSelect) colorSelect.value = defaultColor;

  detailName.textContent = product.name;
  detailPrice.textContent = money(product.price);
  detailBullets.innerHTML = product.bullets.map(item => `<li>${item}</li>`).join("");
  detailDescription.innerHTML = product.description;

  function renderSelectedColor(selectedColor) {
    const variant = product.colors[selectedColor] || product.colors[defaultColor];
    setCurrentGallery(variant.gallery);
    detailMainImage.alt = `${product.name} ${selectedColor}`;

    detailThumbs.innerHTML = variant.gallery.map((src, index) => `
      <button type="button" class="thumb-button ${index === 0 ? "active" : ""}" data-index="${index}">
        <img src="${src}" alt="${product.name}">
      </button>
    `).join("");

    detailThumbs.querySelectorAll(".thumb-button").forEach(btn => {
      btn.addEventListener("click", () => {
        updateDetailImageByIndex(Number(btn.dataset.index));
      });
    });

    updateDetailImageByIndex(0);
  }

  renderSelectedColor(defaultColor);

  if (colorSelect) {
    colorSelect.onchange = () => renderSelectedColor(colorSelect.value);
  }

  catalogView.classList.add("hidden");
  detailView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeProduct() {
  detailView.classList.add("hidden");
  catalogView.classList.remove("hidden");
}

function addToCart(product, quantity, size) {
  const selectedColor = colorSelect ? colorSelect.value : "preto";
  const selectedVariant = product.colors[selectedColor] || product.colors.preto || product.colors.branco;

  const existing = state.cart.find(item => item.id === product.id && item.size === size && item.color === selectedColor);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: selectedVariant.cover,
      size,
      color: selectedColor,
      quantity
    });
  }
  renderCart();
  openCart();
}

function renderCart() {
  cartCount.textContent = state.cart.reduce((acc, item) => acc + item.quantity, 0);

  if (!state.cart.length) {
    cartItems.innerHTML = '<p class="empty-state">Seu carrinho está vazio.</p>';
    cartTotal.textContent = money(0);
    return;
  }

  cartItems.innerHTML = state.cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Cor: ${item.color} • Tam. ${item.size} • Qtd. ${item.quantity} • ${money(item.price * item.quantity)}</div>
      </div>
      <button type="button" class="remove-item" data-index="${index}">remover</button>
    </div>
  `).join("");

  const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = money(total);

  cartItems.querySelectorAll(".remove-item").forEach(btn => {
    btn.addEventListener("click", () => {
      state.cart.splice(Number(btn.dataset.index), 1);
      renderCart();
    });
  });
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

function activateLockScreen() {
  gateCard.classList.remove("success", "error");
  gateCard.classList.add("locked");
  gateLockScreen.classList.remove("hidden");
  passwordInput.disabled = true;
  if (lockTimer) clearInterval(lockTimer);

  const updateCountdown = () => {
    const remaining = Math.max(0, state.lockoutUntil - Date.now());
    const seconds = Math.ceil(remaining / 1000);

    if (remaining <= 0) {
      gateCard.classList.remove("locked");
      gateLockScreen.classList.add("hidden");
      passwordInput.disabled = false;
      gateMessage.textContent = "";
      state.lockoutUntil = 0;
      state.failedAttempts = 0;
      saveSecurityState();
      clearInterval(lockTimer);
      lockTimer = null;
      return;
    }

    lockCountdownText.textContent = `tente novamente em ${seconds}s`;
  };

  updateCountdown();
  lockTimer = setInterval(updateCountdown, 250);
}

function handleWrongPassword() {
  state.failedAttempts += 1;
  saveSecurityState();

  gateMessage.textContent = "Senha incorreta.";
  gateCard.classList.remove("success", "locked");
  gateCard.classList.add("error");

  setTimeout(() => {
    gateCard.classList.remove("error");
  }, 500);

  if (state.failedAttempts > MAX_FAILED_ATTEMPTS) {
    state.lockoutUntil = Date.now() + LOCKOUT_MS;
    saveSecurityState();
    activateLockScreen();
  }
}

function syncLockStateOnLoad() {
  if (Date.now() < state.lockoutUntil) {
    activateLockScreen();
  } else {
    state.lockoutUntil = 0;
    saveSecurityState();
  }
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (Date.now() < state.lockoutUntil) {
    activateLockScreen();
    return;
  }

  const typedPassword = passwordInput.value.trim();
  gateMessage.textContent = "";
  gateCard.classList.remove("error");

  if (typedPassword === SITE_PASSWORD) {
    state.failedAttempts = 0;
    state.lockoutUntil = 0;
    saveSecurityState();
    gateCard.classList.remove("error", "locked");
    gateCard.classList.add("success");

    setTimeout(() => {
      passwordGate.classList.add("hidden");
      app.classList.remove("hidden");
      renderProducts(products);
      renderCart();
    }, SUCCESS_DELAY);
  } else {
    handleWrongPassword();
  }
});

searchInput.addEventListener("input", (event) => {
  const value = event.target.value.toLowerCase().trim();
  const filtered = products.filter(item => item.name.toLowerCase().includes(value));
  renderProducts(filtered);
});

qtyMinus.addEventListener("click", () => {
  state.selectedQty = Math.max(1, state.selectedQty - 1);
  qtyValue.textContent = String(state.selectedQty);
});

qtyPlus.addEventListener("click", () => {
  state.selectedQty += 1;
  qtyValue.textContent = String(state.selectedQty);
});

detailAddToCart.addEventListener("click", () => {
  if (!state.selectedProduct) return;
  addToCart(state.selectedProduct, state.selectedQty, sizeSelect.value);
});

backToCatalog.addEventListener("click", closeProduct);
brandHome.addEventListener("click", (event) => {
  event.preventDefault();
  closeProduct();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

themeToggle.addEventListener("click", () => {
  setTheme(state.currentTheme === "dark" ? "light" : "dark");
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// Game
const ctx = runnerCanvas.getContext("2d");

function resizeCanvasForDevice() {
  const ratio = Math.max(1, window.devicePixelRatio || 1);
  const logicalWidth = 900;
  const logicalHeight = 300;
  runnerCanvas.width = logicalWidth * ratio;
  runnerCanvas.height = logicalHeight * ratio;
  runnerCanvas.style.width = "100%";
  runnerCanvas.style.height = "auto";
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function getThemeColors() {
  const isLight = state.currentTheme === "light";
  return {
    bg: isLight ? "#f6f6f0" : "#050505",
    line: isLight ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.12)",
    text: isLight ? "#101010" : "#f5f5f1",
    muted: isLight ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.35)",
    accent: isLight ? "#0c0c0f" : "#f4f4ef"
  };
}

function resetGame() {
  resizeCanvasForDevice();
  gameStarted = false;
  gameOver = false;
  gameRunning = false;
  lastTime = 0;
  score = 0;
  speed = 380;
  spawnTimer = 0;
  runnerState.y = runnerState.groundY - runnerState.height;
  runnerState.velocityY = 0;
  runnerState.grounded = true;
  runnerState.obstacles = [];
  gameStatus.textContent = "toque para começar";
  gameScore.textContent = "00000";
  drawGame();
}

function startGame() {
  if (gameRunning) return;
  if (gameOver) {
    resetGame();
  }
  gameStarted = true;
  gameRunning = true;
  gameStatus.textContent = "correndo";
  animationFrameId = requestAnimationFrame(gameLoop);
}

function stopGameLoop() {
  gameRunning = false;
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}

function drawShirt(x, y, w, h, colors) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(10, 0);
  ctx.lineTo(20, 10);
  ctx.lineTo(w - 20, 10);
  ctx.lineTo(w - 10, 0);
  ctx.lineTo(w, 12);
  ctx.lineTo(w - 10, 22);
  ctx.lineTo(w - 10, h);
  ctx.lineTo(10, h);
  ctx.lineTo(10, 22);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = colors.bg;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w / 2, 13, 7, 0, Math.PI, true);
  ctx.strokeStyle = colors.bg;
  ctx.stroke();
  ctx.restore();
}

function drawWall(obstacle, colors) {
  ctx.save();
  ctx.translate(obstacle.x, obstacle.y);
  ctx.fillStyle = colors.accent;
  ctx.fillRect(0, 0, obstacle.width, obstacle.height);
  ctx.strokeStyle = colors.bg;
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, obstacle.width, obstacle.height);
  ctx.strokeStyle = colors.bg;
  ctx.beginPath();
  ctx.moveTo(obstacle.width * 0.25, 0);
  ctx.lineTo(obstacle.width * 0.25, obstacle.height);
  ctx.moveTo(obstacle.width * 0.5, 0);
  ctx.lineTo(obstacle.width * 0.5, obstacle.height);
  ctx.moveTo(obstacle.width * 0.75, 0);
  ctx.lineTo(obstacle.width * 0.75, obstacle.height);
  ctx.stroke();
  ctx.restore();
}

function drawGame() {
  const colors = getThemeColors();
  ctx.clearRect(0, 0, 900, 300);

  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, 900, 300);

  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 1;
  for (let i = 0; i < 300; i += 6) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(900, i);
    ctx.stroke();
  }

  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, runnerState.groundY + 4);
  ctx.lineTo(900, runnerState.groundY + 4);
  ctx.stroke();

  drawShirt(runnerState.x, runnerState.y, runnerState.width, runnerState.height, colors);
  runnerState.obstacles.forEach(obstacle => drawWall(obstacle, colors));

  if (!gameStarted) {
    ctx.fillStyle = colors.muted;
    ctx.font = '700 20px "Saira Semi Condensed", sans-serif';
    ctx.fillText("aperte espaço ou toque para começar", 282, 58);
  }

  if (gameOver) {
    ctx.fillStyle = colors.text;
    ctx.font = '800 34px "Saira Semi Condensed", sans-serif';
    ctx.fillText("bateu no muro", 340, 72);
    ctx.fillStyle = colors.muted;
    ctx.font = '600 18px "Figtree", sans-serif';
    ctx.fillText("aperte espaço ou toque para reiniciar", 305, 102);
  }
}

function jump() {
  if (!gameStarted) {
    startGame();
  }
  if (runnerState.grounded) {
    runnerState.velocityY = runnerState.jumpForce;
    runnerState.grounded = false;
  }
}

function spawnObstacle() {
  const width = 26 + Math.random() * 30;
  const height = 56 + Math.random() * 54;
  runnerState.obstacles.push({
    x: 930,
    y: runnerState.groundY + 4 - height,
    width,
    height
  });
}

function intersects(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function updateGame(dt) {
  runnerState.velocityY += runnerState.gravity * dt;
  runnerState.y += runnerState.velocityY * dt;

  const floor = runnerState.groundY - runnerState.height;
  if (runnerState.y >= floor) {
    runnerState.y = floor;
    runnerState.velocityY = 0;
    runnerState.grounded = true;
  }

  spawnTimer += dt;
  if (spawnTimer > 1.1 + Math.random() * 0.55) {
    spawnObstacle();
    spawnTimer = 0;
  }

  speed += dt * 7;

  runnerState.obstacles = runnerState.obstacles.filter(obstacle => obstacle.x + obstacle.width > -30);
  runnerState.obstacles.forEach(obstacle => {
    obstacle.x -= speed * dt;
  });

  const shirtHitbox = {
    x: runnerState.x + 8,
    y: runnerState.y + 8,
    width: runnerState.width - 16,
    height: runnerState.height - 8
  };

  if (runnerState.obstacles.some(obstacle => intersects(shirtHitbox, obstacle))) {
    gameOver = true;
    gameRunning = false;
    gameStatus.textContent = "fim de jogo";
    drawGame();
    return;
  }

  score += dt * 100;
  gameScore.textContent = String(Math.floor(score)).padStart(5, "0");
}

function gameLoop(timestamp) {
  if (!gameRunning) return;
  if (!lastTime) lastTime = timestamp;
  const dt = Math.min((timestamp - lastTime) / 1000, 0.024);
  lastTime = timestamp;

  updateGame(dt);
  drawGame();

  if (gameRunning) {
    animationFrameId = requestAnimationFrame(gameLoop);
  }
}

function openGameModal() {
  gameModal.classList.remove("hidden");
  resetGame();
}

function closeGameModal() {
  gameModal.classList.add("hidden");
  stopGameLoop();
}

function handleGameAction() {
  if (gameOver) {
    resetGame();
    startGame();
    return;
  }
  jump();
}

document.addEventListener("keydown", (event) => {
  if (gameModal.classList.contains("hidden")) return;
  if (["Space", "ArrowUp"].includes(event.code)) {
    event.preventDefault();
    handleGameAction();
  }
});

runnerCanvas.addEventListener("pointerdown", handleGameAction);
openGameButton.addEventListener("click", openGameModal);
closeGameButton.addEventListener("click", closeGameModal);
closeGameBackdrop.addEventListener("click", closeGameModal);

window.addEventListener("resize", () => {
  if (!gameModal.classList.contains("hidden")) {
    resetGame();
  }
});

setTheme(state.currentTheme);
syncLockStateOnLoad();
resetGame();
async function finalizarCompra() {
  const carrinho = JSON.parse(localStorage.getItem("cart")) || [];

  if (carrinho.length === 0) {
    alert("Carrinho vazio");
    return;
  }

  const items = carrinho.map(item => ({
    title: item.name,
    quantity: item.quantity,
    unit_price: item.price
  }));

  const response = await fetch("http://localhost:3000/create_preference", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ items })
  });

  const data = await response.json();

  window.location.href = `https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=${data.id}`;
}

const finishPurchaseBtn = document.getElementById("finishPurchase");
const checkoutMessage = document.getElementById("checkoutMessage");

function buildCheckoutItemsFromCart() {
  return state.cart.map(item => ({
    title: `${item.name} | ${item.color} | Tam. ${item.size}`,
    quantity: Number(item.quantity),
    unit_price: Number(item.price),
    currency_id: "BRL"
  }));
}

async function finalizarCompraMercadoPago() {
  if (!state.cart.length) {
    if (checkoutMessage) {
      checkoutMessage.textContent = "Seu carrinho está vazio.";
      checkoutMessage.className = "checkout-message error";
    }
    openCart();
    return;
  }

  if (checkoutMessage) {
    checkoutMessage.textContent = "Criando checkout...";
    checkoutMessage.className = "checkout-message";
  }

  const payload = {
    items: buildCheckoutItemsFromCart(),
    externalReference: `RASA-${Date.now()}`
  };

  try {
    const response = await fetch("http://localhost:3000/api/create_preference", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Erro ao criar checkout.");
    }

    if (!data.init_point) {
      throw new Error("O checkout não retornou a URL de pagamento.");
    }

    if (checkoutMessage) {
      checkoutMessage.textContent = "Redirecionando para o Mercado Pago...";
      checkoutMessage.className = "checkout-message success";
    }

    window.location.href = data.init_point;
  } catch (error) {
    console.error("Erro no checkout:", error);
    if (checkoutMessage) {
      checkoutMessage.textContent = error.message || "Não foi possível iniciar o pagamento.";
      checkoutMessage.className = "checkout-message error";
    }
  }
}

if (finishPurchaseBtn) {
  finishPurchaseBtn.addEventListener("click", finalizarCompraMercadoPago);
}


galleryPrev?.addEventListener("click", () => {
  updateDetailImageByIndex(state.currentGalleryIndex - 1);
});

galleryNext?.addEventListener("click", () => {
  updateDetailImageByIndex(state.currentGalleryIndex + 1);
});

initBannerSlider();
updateCartUrgency();
