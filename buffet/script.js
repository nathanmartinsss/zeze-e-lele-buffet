function scrollToSection(selector) {
  const element = document.querySelector(selector);
  if (element) {
    const header = document.querySelector('.nav-menu'); 
    const headerOffset = header.offsetHeight;           
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a[data-scroll]');

  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault(); 
      const target = this.getAttribute('data-scroll'); 
      scrollToSection(target); 
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("imagem-grande");
  const linksScroll = document.querySelectorAll('a[data-scroll]');

  
  modal.style.display = "none";

  
  window.abrirImagem = function(src) {
    modalImg.src = src;
    modal.style.display = "flex";
  }

  
  window.fecharImagem = function() {
    modal.style.display = "none";
    modalImg.src = ""; 
  }

  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) fecharImagem();
  });

  
  linksScroll.forEach(link => {
    link.addEventListener('click', () => {
      fecharImagem();
    });
  });

  
  document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") fecharImagem();
  });
});