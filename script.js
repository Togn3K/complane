const offers = [
  {
    id: "dasty",
    provider: "DastyFlySim",
    experienceName: "Boeing 737-800NG Full Motion",
    duration: "90 minuti",
    simType: "Full Motion",
    location: "Orio al Serio (zona Bergamo)",
    guidance: "Sessione guidata con briefing iniziale.",
    extras: "Cockpit con movimento realistico e atmosfera da linea vera.",
    giftNotes: "Esperienza in formato voucher regalo dal sito ufficiale.",
    vibe: "Versione super immersiva: sembra davvero di lasciare il gate.",
    highlights: [
      "Cockpit Boeing 737-800NG con movimento.",
      "Decolli, manovre e atterraggi in condizioni meteo diverse.",
      "Esperienza lunga: una vera full immersion da comandante.",
      "Possibilita di portare fino a due accompagnatori in cabina.",
    ],
    images: [
      {
        url: "https://dastyflysim.com/wp-content/uploads/2021/03/32.jpg",
        alt: "Cabina Boeing 737-800NG DastyFlySim",
      },
      {
        url: "https://dastyflysim.com/wp-content/uploads/2021/03/4.jpg",
        alt: "Dettaglio cockpit DastyFlySim",
      },
      {
        url: "https://dastyflysim.com/wp-content/uploads/2021/03/2009_DFS_0307-mod-e1623168293719.jpg",
        alt: "Postazione simulatore DastyFlySim",
      },
      {
        url: "https://dastyflysim.com/wp-content/uploads/2021/03/34.jpg",
        alt: "Strumentazione Boeing 737 DastyFlySim",
      },
    ],
    imageCredit: "Foto: DastyFlySim (sito ufficiale)",
    detailsUrl: "https://dastyflysim.com/simulatore/boeing-737-800ng-full-motion/",
    tag: "Bergamo / Full Motion",
  },
  {
    id: "aviomar",
    provider: "Aviomar Flight Academy",
    experienceName: "Boeing 737-800W Statico",
    duration: "60 minuti",
    simType: "Statico professionale",
    location: "Monterotondo (Roma)",
    guidance: "Sessione assistita da istruttore di volo.",
    extras: "Formato regalo con buono + cofanetto gadget (ritiro a Roma Urbe).",
    giftNotes: "Buono regalo e cofanetto disponibili su richiesta.",
    vibe: "Versione academy: piu scuola di volo, perfetta per sentirsi in training.",
    highlights: [
      "Cockpit Boeing 737-800W certificato ENAC per uso professionale.",
      "Sessione tipica con decollo, manovre, salite/discese e atterraggi.",
      "Assistenza uno-a-uno con istruttore durante tutto il volo.",
      "Gift box con gadget dedicati al mondo volo (ritiro in sede Urbe).",
    ],
    images: [
      {
        url: "https://www.aviomarscuoladivolo.com/immagini/109/S-B737-01.jpg",
        alt: "Cabina Boeing 737-800W Aviomar",
      },
      {
        url: "https://www.aviomarscuoladivolo.com/immagini/109/S-B737-02.jpg",
        alt: "Dettaglio strumenti Boeing 737 Aviomar",
      },
      {
        url: "https://www.aviomarscuoladivolo.com/immagini/109/S-B737-03.jpg",
        alt: "Simulatore Boeing 737 Aviomar",
      },
      {
        url: "https://www.aviomarscuoladivolo.com/immagini/109/S-B737-04.jpg",
        alt: "Postazione professionale Aviomar",
      },
    ],
    imageCredit: "Foto: Aviomar Flight Academy (sito ufficiale)",
    detailsUrl: "https://www.aviomarscuoladivolo.com/boeing737-800w.html",
    tag: "Roma / Statico",
  },
];

const compareRows = [
  {
    title: "Durata della missione",
    values: {
      dasty: "90 minuti in cabina",
      aviomar: "60 minuti in cabina",
    },
  },
  {
    title: "Tipo di simulatore",
    values: {
      dasty: "Full motion con sensazione di movimento",
      aviomar: "Statico professionale",
    },
  },
  {
    title: "Stile esperienza",
    values: {
      dasty: "Immersiva e cinematografica",
      aviomar: "Formativa, taglio academy",
    },
  },
  {
    title: "Localita",
    values: {
      dasty: "Area Bergamo / Orio al Serio",
      aviomar: "Area Roma / Monterotondo",
    },
  },
  {
    title: "Extra regalo",
    values: {
      dasty: "Voucher esperienza",
      aviomar: "Voucher + cofanetto gadget",
    },
  },
];

function renderCompare() {
  const compareGrid = document.getElementById("compare-grid");
  const first = offers[0];
  const second = offers[1];

  const headerLabel = document.createElement("p");
  headerLabel.className = "row-title";
  headerLabel.textContent = "Parametro";
  compareGrid.appendChild(headerLabel);

  const firstLabel = document.createElement("p");
  firstLabel.className = "offer-label";
  firstLabel.textContent = first.provider;
  compareGrid.appendChild(firstLabel);

  const secondLabel = document.createElement("p");
  secondLabel.className = "offer-label";
  secondLabel.textContent = second.provider;
  compareGrid.appendChild(secondLabel);

  compareRows.forEach((row) => {
    const rowTitle = document.createElement("p");
    rowTitle.className = "row-title";
    rowTitle.textContent = row.title;
    compareGrid.appendChild(rowTitle);

    const firstValue = document.createElement("p");
    firstValue.textContent = row.values[first.id];
    compareGrid.appendChild(firstValue);

    const secondValue = document.createElement("p");
    secondValue.textContent = row.values[second.id];
    compareGrid.appendChild(secondValue);
  });
}

function createOfferCard(offer) {
  const article = document.createElement("article");
  article.className = "offer-card reveal";

  const highlights = offer.highlights
    .map((highlight) => `<li>${highlight}</li>`)
    .join("");

  const mediaItems = offer.images
    .map(
      (image) => `
        <figure class="media-item">
          <img src="${image.url}" alt="${image.alt}" loading="lazy" />
        </figure>
      `,
    )
    .join("");

  article.innerHTML = `
    <div class="offer-media-grid">
      ${mediaItems}
      <span class="offer-pill">${offer.tag}</span>
    </div>
    <div class="offer-body">
      <h3>${offer.experienceName}</h3>
      <p class="meta-line"><strong>Durata:</strong> ${offer.duration} | <strong>Dove:</strong> ${offer.location}</p>
      <p class="meta-line"><strong>Guida:</strong> ${offer.guidance}</p>
      <p class="offer-fun">${offer.vibe}</p>
      <ul class="offer-list">${highlights}</ul>
      <p class="meta-line"><strong>Extra:</strong> ${offer.extras}</p>
      <p class="meta-line"><strong>Formato regalo:</strong> ${offer.giftNotes}</p>
      <a class="small-link" href="${offer.detailsUrl}" target="_blank" rel="noopener noreferrer">
        Approfondisci (sito ufficiale)
      </a>
      <p class="meta-line">${offer.imageCredit}</p>
    </div>
  `;

  return article;
}

function renderOffers() {
  const offersContainer = document.getElementById("offers");
  offers.forEach((offer) => {
    offersContainer.appendChild(createOfferCard(offer));
  });
}

function installImageFallbacks() {
  const imageNodes = [...document.querySelectorAll(".media-item img")];

  imageNodes.forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const item = img.closest(".media-item");
        const grid = img.closest(".offer-media-grid");

        if (item) {
          item.classList.add("is-hidden");
        }

        if (!grid) {
          return;
        }

        const visibleItems = grid.querySelectorAll(".media-item:not(.is-hidden)");
        const existingFallback = grid.querySelector(".media-fallback");

        if (visibleItems.length === 0 && !existingFallback) {
          const fallback = document.createElement("p");
          fallback.className = "media-fallback";
          fallback.textContent = "Immagini non disponibili in questo momento.";
          grid.appendChild(fallback);
        }
      },
      { once: true },
    );
  });
}

function renderPhotoCredits() {
  const creditNode = document.getElementById("photo-credits");
  const credits = [...new Set(offers.map((offer) => offer.imageCredit))];
  creditNode.textContent = credits.join(" | ");
}

function initReveal() {
  const revealNodes = [...document.querySelectorAll(".reveal")];
  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealNodes.forEach((node) => observer.observe(node));
}

renderOffers();
renderCompare();
installImageFallbacks();
renderPhotoCredits();
initReveal();
