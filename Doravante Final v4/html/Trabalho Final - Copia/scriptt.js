// script.js - modal para o mapa (fechar com ESC, clique fora, logs)
(function () {
  console.log("script.js carregado");

  const modalInfo = {
    energia: {
      titulo: "Setor 1 – Saúde",
      texto: "Responsável pela distribuição energética de toda Doravante, incluindo monitoramento dos reatores centrais."
    },
    financas: {
      titulo: "Setor 2 – Centro Financeiro",
      texto: "Coração econômico da cidade, onde operam as grandes corporações e o fluxo monetário digital."
    },
    justica: {
      titulo: "Setor 3 – Torre de Justiça",
      texto: "Abriga o conselho supremo, juízes e o sistema de vigilância ética dos cidadãos."
    },
    infra: {
      titulo: "Setor 4 – Núcleo de Infraestrutura",
      texto: "Gerencia transportes, rotas, saneamento e manutenção geral de Doravante."
    },
    setor5: {
      titulo: "Setor 5 – Pesquisa",
      texto: "Centro de inovação e pesquisa tecnológica avançada."
    }
  };

  const overlay = document.getElementById("modal-overlay");
  const titleEl = document.getElementById("modal-title");
  const textEl = document.getElementById("modal-text");
  const closeBtn = document.getElementById("modal-close-btn");
  const modalBox = document.getElementById("modal-box");

  if (!overlay || !titleEl || !textEl || !closeBtn || !modalBox) {
    console.error("script.js: elementos do modal não encontrados. Verifique IDs no HTML.");
    return;
  }

  // Abrir modal
  window.openModal = function (id) {
    console.log("openModal chamado com id =", id);
    const data = modalInfo[id];

    if (!data) {
      titleEl.innerText = "Informação indisponível";
      textEl.innerText = "Não há dados para este local.";
    } else {
      titleEl.innerText = data.titulo;
      textEl.innerText = data.texto;
    }

    overlay.classList.add("active");
    closeBtn.focus();
  };

  // Fechar modal
  function closeModalInternal() {
    overlay.classList.remove("active");
  }

  window.closeModal = closeModalInternal;

  // Botão fechar
  closeBtn.addEventListener("click", function (e) {
    e.preventDefault();
    closeModalInternal();
  });

  // Clique fora do modal
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeModalInternal();
  });

  // Fechar com ESC
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("active")) {
      closeModalInternal();
    }
  });

  // exporta para debug
  window.__modalInfo = modalInfo;
})();

/**
 * Alterna a visibilidade (abre/fecha) dos detalhes de um cartão de distrito.
 * @param {number} cardId - O número do cartão (1, 2, 3, etc.).
 */
function toggleDetails(cardId) {
  const details = document.getElementById(`details-${cardId}`);

  if (!details) {
    console.error("Detalhes não encontrados para o card:", cardId);
    return;
  }

  if (details.style.display === "block") {
    details.style.display = "none";
  } else {
    details.style.display = "block";
  }
}

// Inicialização do sistema de investimentos
function initInvestmentSystem() {
  console.log("Sistema de Investimento Inicializado.");
  // Outras lógicas de inicialização...
}

// Função para animar seções ao scroll
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 }); // 20% do elemento visível para ativar

  elements.forEach(el => observer.observe(el));
}

// Inicializa a animação ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
});
