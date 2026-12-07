let currentPage = 1;
const itemsPerPage = 6;
let totalPages = 0;

function otherCards() {
  const grid = document.getElementById("otherProjectGrid");
  if (!grid) return document.querySelectorAll(".project-card");
  return grid.querySelectorAll(".project-card");
}

function initPagination() {
  const projectCards = otherCards();
  totalPages = Math.ceil(projectCards.length / itemsPerPage);

  const paginationNumbers = document.getElementById("paginationNumbers");
  if (paginationNumbers) {
    paginationNumbers.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
      const pageNumber = document.createElement("button");
      pageNumber.type = "button";
      pageNumber.className = "page-number";
      pageNumber.textContent = i;
      pageNumber.setAttribute("aria-label", i + "페이지");
      pageNumber.addEventListener("click", () => goToPage(i));
      paginationNumbers.appendChild(pageNumber);
    }
  }

  const paginationContainer =
    document.getElementById("otherPagination") ||
    document.querySelector(".pagination-container");
  if (paginationContainer) {
    paginationContainer.style.display = totalPages > 1 ? "flex" : "none";
  }

  if (totalPages <= 1) {
    projectCards.forEach((card) => {
      card.classList.remove("hide");
      card.style.display = "";
    });
  } else {
    showPage(1);
  }
}

function showPage(page) {
  const projectCards = otherCards();
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  projectCards.forEach((card, i) => {
    const show = i >= startIndex && i < endIndex;
    card.classList.toggle("hide", !show);
    card.style.display = show ? "" : "none";
  });

  document.querySelectorAll("#otherPagination .page-number").forEach((btn, index) => {
    const active = index + 1 === page;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });

  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  if (prevBtn) prevBtn.disabled = page === 1;
  if (nextBtn) nextBtn.disabled = page === totalPages;

  currentPage = page;
}

function goToPage(page) {
  if (page >= 1 && page <= totalPages) {
    showPage(page);
  }
}

function changePage(direction) {
  const newPage = currentPage + direction;
  if (newPage >= 1 && newPage <= totalPages) {
    showPage(newPage);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPagination);
} else {
  initPagination();
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    if (!isMobile) {
      card.style.transform = 'translateY(-8px) scale(1.02)';
    }
  });
  
  card.addEventListener('mouseleave', () => {
    if (!isMobile) {
      card.style.transform = 'translateY(0) scale(1)';
    }
  });
});

const projectImages = document.querySelectorAll('.project-image');
projectImages.forEach(image => {
  image.addEventListener('click', () => {
    image.style.transform = 'scale(1.05)';
    image.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      image.style.transform = 'scale(1)';
    }, 300);
  });
});

const projectTitles = document.querySelectorAll('.project-content h3');
projectTitles.forEach(title => {
  title.addEventListener('click', () => {
    title.style.color = '#3498db';
    title.style.transition = 'color 0.3s ease';
    
    setTimeout(() => {
      title.style.color = '#2c3e50';
    }, 1000);
  });
});

const projectDescriptions = document.querySelectorAll('.project-content p');
projectDescriptions.forEach(desc => {
  desc.addEventListener('click', () => {
    desc.style.backgroundColor = '#f8f9fa';
    desc.style.padding = '1rem';
    desc.style.borderRadius = '8px';
    desc.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      desc.style.backgroundColor = 'transparent';
      desc.style.padding = '0';
      desc.style.borderRadius = '0';
    }, 2000);
  });
});

const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach(link => {
  link.addEventListener('click', () => {
    link.style.transform = 'scale(1.05)';
    link.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      link.style.transform = 'scale(1)';
    }, 300);
  });
});

const paginationBtns = document.querySelectorAll('.pagination-btn');
paginationBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.style.transform = 'scale(1.1)';
    btn.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      btn.style.transform = 'scale(1)';
    }, 300);
  });
});

const pageNumbers = document.querySelectorAll('.page-number');
pageNumbers.forEach(number => {
  number.addEventListener('click', () => {
    number.style.transform = 'scale(1.2)';
    number.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      number.style.transform = 'scale(1)';
    }, 300);
  });
});

const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(-8px) scale(1.05)';
    }
  });
  
  item.addEventListener('mouseleave', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(0) scale(1)';
    }
  });
});

const skillIcons = document.querySelectorAll('.skill-item i');
skillIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    icon.style.transform = 'rotate(360deg)';
    icon.style.transition = 'transform 0.5s ease';
    
    setTimeout(() => {
      icon.style.transform = 'rotate(0deg)';
    }, 500);
  });
});

const skillNames = document.querySelectorAll('.skill-item span');
skillNames.forEach(name => {
  name.addEventListener('click', () => {
    name.style.color = '#3498db';
    name.style.transition = 'color 0.3s ease';
    
    setTimeout(() => {
      name.style.color = '#2c3e50';
    }, 1000);
  });
});

const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(-8px) scale(1.02)';
    }
  });
  
  item.addEventListener('mouseleave', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(0) scale(1)';
    }
  });
});

const timelineDates = document.querySelectorAll('.timeline-date');
timelineDates.forEach(date => {
  date.addEventListener('click', () => {
    date.style.transform = 'scale(1.1)';
    date.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      date.style.transform = 'scale(1)';
    }, 300);
  });
});

const timelineContents = document.querySelectorAll('.timeline-content');
timelineContents.forEach(content => {
  content.addEventListener('click', () => {
    content.style.backgroundColor = '#f8f9fa';
    content.style.padding = '2.5rem';
    content.style.borderRadius = '12px';
    content.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      content.style.backgroundColor = 'white';
      content.style.padding = '2rem';
      content.style.borderRadius = '8px';
    }, 2000);
  });
});

const contactItems = document.querySelectorAll('.contact-item-simple');
contactItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(-8px) scale(1.02)';
    }
  });
  
  item.addEventListener('mouseleave', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(0) scale(1)';
    }
  });
});

const contactIcons = document.querySelectorAll('.contact-item-simple i');
contactIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    icon.style.transform = 'rotate(360deg)';
    icon.style.transition = 'transform 0.5s ease';
    
    setTimeout(() => {
      icon.style.transform = 'rotate(0deg)';
    }, 500);
  });
});

const contactLinks = document.querySelectorAll('.contact-item-simple a');
contactLinks.forEach(link => {
  link.addEventListener('click', () => {
    link.style.transform = 'scale(1.05)';
    link.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      link.style.transform = 'scale(1)';
    }, 300);
  });
});

const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  heroTitle.addEventListener('click', () => {
    heroTitle.style.transform = 'rotate(5deg)';
    heroTitle.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      heroTitle.style.transform = 'rotate(0deg)';
    }, 300);
  });
}

const heroDescription = document.querySelector('.hero-description');
if (heroDescription) {
  heroDescription.addEventListener('click', () => {
    heroDescription.style.backgroundColor = '#f8f9fa';
    heroDescription.style.padding = '1.5rem';
    heroDescription.style.borderRadius = '12px';
    heroDescription.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      heroDescription.style.backgroundColor = 'transparent';
      heroDescription.style.padding = '0';
      heroDescription.style.borderRadius = '0';
    }, 2000);
  });
}

const achievementText = document.querySelector('.achievement-text');
if (achievementText) {
  achievementText.addEventListener('click', () => {
    achievementText.style.backgroundColor = '#f8f9fa';
    achievementText.style.padding = '1.5rem';
    achievementText.style.borderRadius = '12px';
    achievementText.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      achievementText.style.backgroundColor = 'transparent';
      achievementText.style.padding = '0';
      achievementText.style.borderRadius = '0';
    }, 2000);
  });
}

const heroButtons = document.querySelectorAll('.btn');
heroButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.style.transform = 'scale(1.05)';
    btn.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      btn.style.transform = 'scale(1)';
    }, 300);
  });
});

const codeLines = document.querySelectorAll('.code-line');
codeLines.forEach(line => {
  line.addEventListener('click', () => {
    line.style.transform = 'scale(1.05)';
    line.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      line.style.transform = 'scale(1)';
    }, 300);
  });
});

const aboutText = document.querySelector('.about-text');
if (aboutText) {
  aboutText.addEventListener('mouseenter', () => {
    if (!isMobile) {
      aboutText.style.transform = 'scale(1.02)';
      aboutText.style.transition = 'transform 0.3s ease';
    }
  });
  
  aboutText.addEventListener('mouseleave', () => {
    if (!isMobile) {
      aboutText.style.transform = 'scale(1)';
    }
  });
}

const aboutImage = document.querySelector('.about-image');
if (aboutImage) {
  aboutImage.addEventListener('click', () => {
    aboutImage.style.transform = 'scale(1.05)';
    aboutImage.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      aboutImage.style.transform = 'scale(1)';
    }, 300);
  });
}

const statItems = document.querySelectorAll('.stat-item');
statItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(-8px) scale(1.05)';
    }
  });
  
  item.addEventListener('mouseleave', () => {
    if (!isMobile) {
      item.style.transform = 'translateY(0) scale(1)';
    }
  });
});

const statNumbers = document.querySelectorAll('.stat-item h4');
statNumbers.forEach(number => {
  number.addEventListener('click', () => {
    number.style.color = '#e74c3c';
    number.style.transition = 'color 0.3s ease';
    
    setTimeout(() => {
      number.style.color = '#3498db';
    }, 1000);
  });
});

const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
  title.addEventListener('click', () => {
    title.style.transform = 'rotate(5deg)';
    title.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      title.style.transform = 'rotate(0deg)';
    }, 300);
  });
});

const skillsCategories = document.querySelectorAll('.skills-category');
skillsCategories.forEach(category => {
  category.addEventListener('mouseenter', () => {
    if (!isMobile) {
      category.style.transform = 'scale(1.02)';
      category.style.transition = 'transform 0.3s ease';
    }
  });
  
  category.addEventListener('mouseleave', () => {
    if (!isMobile) {
      category.style.transform = 'scale(1)';
    }
  });
});

const contactMessage = document.querySelector('.contact-message');
if (contactMessage) {
  contactMessage.addEventListener('click', () => {
    contactMessage.style.backgroundColor = '#e3f2fd';
    contactMessage.style.padding = '2rem';
    contactMessage.style.borderRadius = '15px';
    contactMessage.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      contactMessage.style.backgroundColor = 'rgba(52, 152, 219, 0.05)';
      contactMessage.style.padding = '1.5rem';
      contactMessage.style.borderRadius = '10px';
    }, 2000);
  });
}

function projectTitleFrom(element) {
  const card = element && element.closest(".project-card");
  const title = card && card.querySelector("h3");
  return title ? title.textContent.trim() : "프로젝트";
}

function showDemoModal(title, label, message) {
  const modal = document.getElementById("demoModal");
  const nameEl = document.getElementById("demoModalProject");
  const labelEl = document.getElementById("demoModalLabel");
  const messageEl = document.getElementById("demoModalMessage");
  if (!modal) return;
  if (nameEl) nameEl.textContent = title || "프로젝트";
  if (labelEl) labelEl.textContent = label || "서비스 중";
  if (messageEl) messageEl.textContent = message || "곧 서비스할예정입니다";
  modal.classList.add("open");
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeDemoModal() {
  const modal = document.getElementById("demoModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("otherProjectsToggle");
  const panel = document.getElementById("otherProjectsPanel");
  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".project-image img").forEach((img) => {
    const markFailed = () => {
      const box = img.parentElement;
      if (!box || box.classList.contains("project-image-fallback")) return;
      const card = box.closest(".project-card");
      const title = card ? card.querySelector("h3").textContent : "";
      box.classList.add("project-image-fallback");
      box.replaceChildren();
      const span = document.createElement("span");
      span.className = "project-image-fallback-title";
      span.textContent = title;
      box.appendChild(span);
    };
    img.addEventListener("error", markFailed);
    if (img.complete && img.naturalWidth === 0) markFailed();
  });

  document.querySelectorAll("button.pdf-pending").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      showDemoModal(projectTitleFrom(button), "기술 포트폴리오 PDF", "준비중입니다");
    });
  });

  document.querySelectorAll("button.demo-status").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      showDemoModal(projectTitleFrom(button));
    });
  });

  const demoButtons = document.querySelectorAll('a[href*="github.com"]');
  demoButtons.forEach(button => {
    if (button.textContent.includes('데모') || button.textContent.includes('Demo')) {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        showDemoModal(projectTitleFrom(button));
      });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDemoModal();
  });
  
  const codeLinks = document.querySelectorAll('a.project-link[href="#"]');
  codeLinks.forEach(link => {
    if (link.textContent.includes('코드') || link.textContent.includes('Code')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showDemoModal(projectTitleFrom(link));
      });
    }
  });
});

window.onclick = function(event) {
  const modal = document.getElementById('demoModal');
  if (event.target === modal) {
    closeDemoModal();
  }
}

const PDFJS_BASE = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/";
let pdfjsLibPromise = null;
let pdfModalPrevOverflow = "";
let pdfRenderToken = 0;
let pdfModalDoc = null;

function loadPdfJs() {
  if (!pdfjsLibPromise) {
    pdfjsLibPromise = import(PDFJS_BASE + "pdf.min.mjs").then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = PDFJS_BASE + "pdf.worker.min.mjs";
      return lib;
    });
    pdfjsLibPromise.catch(() => {
      pdfjsLibPromise = null;
    });
  }
  return pdfjsLibPromise;
}

function setPdfModalStatus(text) {
  document.getElementById("pdfModalStatus").textContent = text;
}

function releasePdfModalDoc() {
  if (pdfModalDoc) {
    pdfModalDoc.destroy();
    pdfModalDoc = null;
  }
}

async function renderPdfPages(url) {
  const token = ++pdfRenderToken;
  releasePdfModalDoc();
  const container = document.getElementById("pdfModalPages");
  const count = document.getElementById("pdfModalCount");
  container.innerHTML = "";
  count.textContent = "";
  setPdfModalStatus("PDF를 불러오는 중입니다…");
  try {
    const lib = await loadPdfJs();
    if (token !== pdfRenderToken) return;
    const doc = await lib.getDocument(url).promise;
    if (token !== pdfRenderToken) {
      doc.destroy();
      return;
    }
    pdfModalDoc = doc;
    count.textContent = "총 " + doc.numPages + "페이지";
    const styles = getComputedStyle(container);
    const innerWidth =
      container.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
    const targetWidth = Math.min(Math.max(innerWidth, 200), 1000);
    const ratio = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      if (token !== pdfRenderToken) return;
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: (targetWidth / base.width) * ratio });
      const canvas = document.createElement("canvas");
      canvas.className = "pdf-modal-page";
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", n + "페이지");
      const label = document.createElement("span");
      label.className = "pdf-modal-page-label";
      label.textContent = n + " / " + doc.numPages;
      container.appendChild(canvas);
      container.appendChild(label);
      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      if (token !== pdfRenderToken) return;
      if (n === 1) setPdfModalStatus("");
    }
  } catch (error) {
    if (token !== pdfRenderToken) return;
    container.innerHTML = "";
    setPdfModalStatus("미리보기를 불러오지 못했습니다. 새 탭 버튼으로 열어 주세요.");
  }
}

function openPdfModal(url, title) {
  const modal = document.getElementById("pdfModal");
  if (!modal) return false;
  document.getElementById("pdfModalTitle").textContent = title || "기술 포트폴리오";
  document.getElementById("pdfModalOpen").href = url;
  document.getElementById("pdfModalDownload").href = url;
  document.querySelector("#pdfModal .pdf-modal-body").scrollTop = 0;
  pdfModalPrevOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  renderPdfPages(url);
  return true;
}

function closePdfModal() {
  const modal = document.getElementById("pdfModal");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  pdfRenderToken++;
  releasePdfModalDoc();
  document.getElementById("pdfModalPages").innerHTML = "";
  setPdfModalStatus("");
  document.body.style.overflow = pdfModalPrevOverflow;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a.project-link-pdf");
  if (!link) return;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
  if (openPdfModal(link.getAttribute("href"), link.dataset.pdfTitle)) event.preventDefault();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePdfModal();
});

document.addEventListener("click", (event) => {
  if (event.target.id === "pdfModal") closePdfModal();
});
