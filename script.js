const viewer = document.querySelector(".gallery-dialog");

if (viewer && typeof viewer.showModal === "function") {
  const photos = [...document.querySelectorAll(".gallery-photo-link")];
  const heading = viewer.querySelector("h2");
  const largeImage = viewer.querySelector(".gallery-stage img");
  const position = viewer.querySelector(".gallery-position");
  const fullSizeLink = viewer.querySelector(".gallery-full-size");
  let currentIndex = 0;
  let trigger;

  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;
    const link = photos[currentIndex];
    const image = link.querySelector("img");
    heading.textContent = link.nextElementSibling.textContent;
    largeImage.alt = image.alt;
    largeImage.src = image.currentSrc || image.src;
    position.textContent = `${currentIndex + 1} / ${photos.length}`;
    fullSizeLink.href = link.href;
  }

  photos.forEach((link, index) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      event.preventDefault();
      trigger = link;
      showPhoto(index);
      viewer.showModal();
    });
  });

  viewer.querySelector("[data-gallery-prev]").addEventListener("click", () => showPhoto(currentIndex - 1));
  viewer.querySelector("[data-gallery-next]").addEventListener("click", () => showPhoto(currentIndex + 1));
  viewer.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(currentIndex + 1);
    }
  });
  viewer.addEventListener("close", () => trigger?.focus());
}
