// Espera o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {
  // Remove menu manual se ele existir para evitar duplicidade e conflito de IDs
  const existingNav = document.querySelector('nav');
  if (existingNav) existingNav.remove();

  // 1. Injetar o Menu dinamicamente
  const navContainer = document.createElement('nav');
  navContainer.innerHTML = `
    <a class="nav-logo" href="index.html">KRATOS</a>
    <input type="checkbox" id="nav-toggle" class="nav-toggle">
    <label for="nav-toggle" class="nav-toggle-label"><span></span></label>
    <ul class="nav-links">
      <li><a href="index.html">Início</a></li>
      <li><a href="gameplay.html">Gameplay</a></li>
      <li><a href="bestiario.html">Bestiário</a></li>
      <li><a href="arvore-genealogica.html">Árvore Genealógica</a></li>
      <li><a href="historias.html">Histórias</a></li>
      <li><a href="platinar.html">Platinar</a></li>
      <li><a href="loja.html" class="nav-loja-highlight">LOJA</a></li>
    </ul>
    <span class="nav-omega">Ω</span>
  `;
  document.body.prepend(navContainer);

  // 2. Selecionar elementos após a injeção
  const navToggle = navContainer.querySelector('.nav-toggle');
  const navLinks = navContainer.querySelectorAll('.nav-links a');
  const nav = navContainer;

  // Marcar link ativo
  const currentPath = window.location.pathname.split("/").pop().split("#")[0] || "index.html";
  navLinks.forEach(link => {
    if (link.getAttribute('href').startsWith(currentPath) && currentPath !== "") {
      link.classList.add('active');
    }
  });

  // Função para controlar a trava de rolagem do fundo
  let scrollPosition = 0;
  const toggleBodyScroll = () => {
    if (navToggle.checked) {
      scrollPosition = window.pageYOffset;
      document.body.classList.add('no-scroll');
      document.body.style.top = `-${scrollPosition}px`;
      const menuList = nav.querySelector('.nav-links');
      if (menuList) menuList.scrollTop = 0;
    } else {
      document.body.classList.remove('no-scroll');
      document.body.style.top = '';
      window.scrollTo(0, scrollPosition);
    }
  };

  navToggle.addEventListener('change', toggleBodyScroll);

  // Adiciona um evento de clique em cada link do menu
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.checked = false; // Desmarca o checkbox, fechando o menu
      toggleBodyScroll(); // Destrava o scroll ao clicar em um link
    });
  });

  // Altera o fundo do nav ao rolar a página
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  });

  // Lógica para os botões da página Platinar
  const calcBtn = document.querySelector('.tool-card:nth-child(2) button');
  const mapBtn = document.querySelector('.tool-card:nth-child(3) button');
  const calcModal = document.getElementById('calc-modal');
  const closeBtn = document.querySelector('.close-modal');
  const select = document.getElementById('upgrade-select');
  const resultDiv = document.getElementById('calc-result');

  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      calcModal.style.display = 'flex';
    });
  }

  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      window.open('https://mapgenie.io/god-of-war-ragnarok', '_blank');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      calcModal.style.display = 'none';
    });
  }

  if (select) {
    const costs = {
      "2": { mats: "1 Chama Congelada", hack: "1.250" },
      "3": { mats: "1 Chama Congelada", hack: "3.500" },
      "4": { mats: "1 Chama Congelada", hack: "8.000" },
      "5": { mats: "1 Chama Congelada", hack: "18.000" },
      "6": { mats: "1 Névoa Arrefecedora de Niflheim", hack: "50.000" }
    };

    select.addEventListener('change', (e) => {
      const val = e.target.value;
      if (costs[val]) {
        resultDiv.style.display = 'block';
        document.getElementById('res-mats').innerText = `Material: ${costs[val].mats}`;
        document.getElementById('res-hack').innerText = `Custo: ${costs[val].hack} Hacksilver`;
      } else {
        resultDiv.style.display = 'none';
      }
    });
  }
});