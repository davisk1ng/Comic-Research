const panel = document.querySelector('#posters');
const gallery = document.querySelector('#poster-gallery');
const project = document.querySelector('#featured-project');
const number = document.querySelector('#featured-number');
const title = document.querySelector('#featured-title');
const description = document.querySelector('#featured-description');
const cards = document.querySelectorAll('.archive-card-link');

cards[0].setAttribute('aria-current', 'true');

cards.forEach((card, index) => {
  card.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (event.detail > 0) card.blur();

    cards.forEach((item) => item.removeAttribute('aria-current'));
    card.setAttribute('aria-current', 'true');
    number.textContent = card.querySelector('div span').textContent;
    title.textContent = index === 0 ? 'Poster series' : card.querySelector('h3').textContent;
    gallery.hidden = index !== 0;
    project.hidden = index === 0;
    project.replaceChildren();

    if (index === 0) {
      description.textContent = 'FOUR POSTERS / SELECT AN IMAGE TO VIEW FULL SIZE ↗';
    } else {
      const url = card.getAttribute('href');
      const extension = url.split('.').pop().toLowerCase();
      const preview = document.createElement(extension === 'pdf' ? 'iframe' : extension === 'mp4' ? 'video' : 'img');
      preview.className = 'featured-preview';
      preview.src = url;
      if (extension === 'pdf') preview.title = `${title.textContent} PDF preview`;
      else if (extension === 'mp4') {
        preview.autoplay = true;
        preview.controls = false;
        preview.loop = true;
        preview.muted = true;
        preview.playsInline = true;
        preview.preload = 'auto';
      } else preview.alt = `${title.textContent} project`;

      const open = document.createElement('a');
      open.className = 'featured-open';
      open.href = url;
      open.target = '_blank';
      open.rel = 'noopener';
      open.textContent = 'OPEN PROJECT IN A NEW TAB ↗';
      description.textContent = `${extension.toUpperCase()} / OPEN THE PROJECT TO VIEW FULL SIZE ↗`;
      project.append(preview, open);
    }

    panel.scrollIntoView({ block: 'start' });
  });
});
