(function () {
  'use strict';

  const album = document.getElementById('life-drawer');
  const viewer = document.getElementById('life-viewer');
  if (!album || !viewer) return;

  function localMedia(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      const protocolAllowed = ['http:', 'https:', 'file:'].includes(url.protocol);
      return protocolAllowed && url.origin === window.location.origin ? url.href : null;
    } catch (_) {
      return null;
    }
  }

  const entries = Array.isArray(window.LIFE_PHOTOS) ? window.LIFE_PHOTOS : [];
  const photos = entries.reduce(function (result, entry) {
    if (!entry || typeof entry !== 'object') return result;
    const src = localMedia(entry.src);
    if (!src) return result;
    const caption = typeof entry.caption === 'string' ? entry.caption : '';
    const type = entry.type === 'video' ? 'video' : 'image';
    const title = typeof entry.title === 'string' ? entry.title : '';
    const alt = typeof entry.alt === 'string' && entry.alt.trim()
      ? entry.alt : (caption || 'Life photo ' + (result.length + 1));
    const thumbnail = localMedia(entry.thumbnail) || (type === 'image' ? src : null);
    if (!thumbnail) return result;
    const category = ['music', 'films', 'scenery'].includes(entry.category) ? entry.category : 'football';
    const group = category === 'films' && typeof entry.group === 'string' ? entry.group.trim() : '';
    result.push({ src: src, thumbnail: thumbnail, caption: caption, alt: alt, title: title, type: type, category: category, group: group });
    return result;
  }, []);

  if (!photos.length) return;

  const grid = album.querySelector('.life-grid');
  const image = viewer.querySelector('.life-viewer-image');
  const video = viewer.querySelector('.life-viewer-video');
  const caption = viewer.querySelector('.life-viewer-caption');
  const counter = viewer.querySelector('.life-viewer-count');
  const error = viewer.querySelector('.life-viewer-error');
  const previous = viewer.querySelector('.life-previous');
  const next = viewer.querySelector('.life-next');
  let current = 0;
  let trigger = null;
  let activePhotos = [];
  const categories = {
    football: {
      title: 'Football',
      description: 'From captaining my school team to following Spurs, football has been part of my life for years.'
    },
    music: {
      title: 'Music',
      description: 'Live hip-hop, from Hainan to Hangzhou. Kanye West is my favourite rapper.'
    },
    films: {
      title: 'Films',
      description: 'A few of my favourite films.'
    },
    scenery: {
      title: 'Scenery',
      description: 'Beautiful East Malaysia, clean and green Singapore, and my beloved hometown, Hangzhou.'
    }
  };

  function resetVideo() {
    video.pause();
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
    video.hidden = true;
  }

  function showMedia(index) {
    if (!activePhotos.length) return;
    resetVideo();
    image.hidden = true;
    image.removeAttribute('src');
    current = (index + activePhotos.length) % activePhotos.length;
    const photo = activePhotos[current];
    error.hidden = true;
    if (photo.type === 'video') {
      video.hidden = false;
      video.setAttribute('aria-label', photo.alt);
      video.poster = photo.thumbnail;
      video.src = photo.src;
    } else {
      image.hidden = false;
      image.alt = photo.alt;
      image.src = photo.src;
    }
    caption.textContent = photo.caption;
    caption.hidden = !photo.caption;
    counter.textContent = (current + 1) + ' / ' + activePhotos.length;
  }

  function openMedia(index, button) {
    if (index < 0 || !activePhotos.length) return;
    trigger = button;
    showMedia(index);
    viewer.showModal();
    document.body.classList.add('life-viewer-open');
  }

  const groupedEntries = new Map();
  photos.forEach(function (photo) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'life-photo';
    button.setAttribute('aria-label', (photo.type === 'video' ? 'Watch ' : 'View ') + photo.alt);
    const thumbnail = document.createElement('img');
    thumbnail.src = photo.thumbnail;
    thumbnail.alt = photo.alt;
    thumbnail.width = 320;
    thumbnail.height = 240;
    thumbnail.loading = 'lazy';
    thumbnail.decoding = 'async';
    thumbnail.addEventListener('error', function () {
      if (photo.type === 'image' && thumbnail.src !== photo.src) {
        thumbnail.src = photo.src;
      } else {
        thumbnail.hidden = true;
        const label = document.createElement('span');
        label.className = 'life-photo-unavailable';
        label.textContent = 'Preview unavailable';
        button.appendChild(label);
      }
    });
    button.appendChild(thumbnail);
    if (photo.type === 'video') {
      const badge = document.createElement('span');
      badge.className = 'life-video-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = '▶ Video';
      button.appendChild(badge);
    }
    button.addEventListener('click', function () { openMedia(activePhotos.indexOf(photo), button); });
    if (photo.group && groupedEntries.has(photo.group)) {
      const groupedEntry = groupedEntries.get(photo.group);
      let pair = groupedEntry.querySelector('.life-pair');
      if (!pair) {
        pair = document.createElement('div');
        pair.className = 'life-pair';
        const firstButton = groupedEntry.querySelector('.life-photo');
        groupedEntry.insertBefore(pair, firstButton);
        pair.appendChild(firstButton);
      }
      pair.appendChild(button);
      return;
    }
    const entry = document.createElement('figure');
    entry.className = 'life-entry';
    entry.dataset.category = photo.category;
    if (photo.group) groupedEntries.set(photo.group, entry);
    entry.appendChild(button);
    const description = document.createElement('figcaption');
    description.className = 'life-entry-caption';
    if (photo.title) {
      const title = document.createElement('h4');
      title.textContent = photo.title;
      description.appendChild(title);
    }
    if (photo.caption) {
      const text = document.createElement('p');
      text.textContent = photo.caption;
      description.appendChild(text);
    }
    entry.appendChild(description);
    grid.appendChild(entry);
  });

  const count = album.querySelector('.life-count');
  function setCategory(category) {
    if (!Object.prototype.hasOwnProperty.call(categories, category)) return;
    if (viewer.open) { trigger = null; viewer.close(); }
    activePhotos = photos.filter(function (photo) { return photo.category === category; });
    current = 0;
    grid.querySelectorAll('.life-entry').forEach(function (entry) {
      entry.hidden = entry.dataset.category !== category;
    });
    album.querySelectorAll('[data-life-category]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.lifeCategory === category));
    });
    album.querySelector('#life-category-title').textContent = categories[category].title;
    album.querySelector('.life-section-intro p').textContent = categories[category].description;
    viewer.querySelector('.life-viewer-title').textContent = categories[category].title;
    album.querySelector('.life-empty').hidden = !!activePhotos.length;
    grid.hidden = !activePhotos.length;
    if (category === 'films') {
      const filmCount = new Set(activePhotos.map(function (photo) { return photo.group || photo.src; })).size;
      count.textContent = filmCount + (filmCount === 1 ? ' film' : ' films');
    } else {
      count.textContent = activePhotos.length + (activePhotos.length === 1 ? ' moment' : ' moments');
    }
    count.hidden = false;
    previous.disabled = activePhotos.length < 2;
    next.disabled = activePhotos.length < 2;
    album.querySelector('.life-panel').scrollTop = 0;
  }
  album.querySelectorAll('[data-life-category]').forEach(function (button) {
    button.addEventListener('click', function () { setCategory(button.dataset.lifeCategory); });
  });
  setCategory('football');

  image.addEventListener('error', function () {
    if (!viewer.open || image.hidden || !activePhotos[current] || activePhotos[current].type !== 'image') return;
    image.hidden = true;
    error.hidden = false;
  });
  video.addEventListener('error', function () {
    if (!viewer.open || video.hidden || !video.getAttribute('src')) return;
    video.hidden = true;
    error.hidden = false;
  });
  previous.addEventListener('click', function () { showMedia(current - 1); });
  next.addEventListener('click', function () { showMedia(current + 1); });
  viewer.querySelector('.life-close').addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (event) {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', function (event) {
    if (event.target === video) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showMedia(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  viewer.addEventListener('close', function () {
    resetVideo();
    document.body.classList.remove('life-viewer-open');
    image.removeAttribute('src');
    if (trigger) trigger.focus({ preventScroll: true });
  });
})();
