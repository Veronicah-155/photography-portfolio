// =========================
// Nicah Shots Gallery Loader
// =========================

const gallery = document.querySelector(".gallery-grid");

const photos = [
  { src: "./assets/1.jpg" },
  { src: "./assets/2.jpg" },
  { src: "./assets/3.jpg" },
  { src: "./assets/4.jpg" },
  { src: "./assets/5.jpg" },
  { src: "./assets/6.jpg" },
  { src: "./assets/7.jpg" },
  { src: "./assets/10.jpg" },
  { src: "./assets/11.jpg" },
  { src: "./assets/12.jpg" },
  { src: "./assets/13.jpg" },
  { src: "./assets/14.jpg" },
  { src: "./assets/15.jpg" },
  { src: "./assets/16.jpg" },
  { src: "./assets/17.jpg" },
  { src: "./assets/18.jpg" },
  { src: "./assets/19.jpg" },
  { src: "./assets/20.jpg" },
  { src: "./assets/21.jpg" },
  { src: "./assets/22.jpg" },
  { src: "./assets/23.jpg" },
  { src: "./assets/25.jpg" },
  { src: "./assets/26.jpg" },
  { src: "./assets/27.jpg" },
  { src: "./assets/28.jpg" },
  { src: "./assets/29.jpg" },
  { src: "./assets/30.jpg" },
  { src: "./assets/31.jpg" },
  { src: "./assets/32.jpg" },
  { src: "./assets/33.jpg" },
  { src: "./assets/34.jpg" },
  { src: "./assets/35.jpg" },
  { src: "./assets/36.jpg" },
  { src: "./assets/37.jpg" },
  { src: "./assets/38.jpg" },
  { src: "./assets/39.jpg" },
  { src: "./assets/40.jpg" },
  { src: "./assets/41.jpg" },
  { src: "./assets/42.jpg" },
  { src: "./assets/43.jpg" },
];

const photoGrid = document.getElementById("photoGrid");

photos.forEach((photo) => {
  const figure = document.createElement("figure");
  figure.classList.add("card");

  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.title;

  const caption = document.createElement("figcaption");
  caption.classList.add("caption");
  caption.textContent = photo.title;

  figure.appendChild(img);
  figure.appendChild(caption);
  photoGrid.appendChild(figure);
});

// Contact form (placeholder)
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert(
    "Message sent! (You can later integrate EmailJS or Formspree to receive emails.)"
  );
});
