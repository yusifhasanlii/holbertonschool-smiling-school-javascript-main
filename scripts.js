// Smiling School — all JavaScript, executed only once the document is loaded.
// Each block is guarded by the presence of its target element, so the same
// file can be shared by every page and only runs what that page needs.

const API = 'https://smileschool-api.hbtn.info';

$(document).ready(function () {
  if ($('#quotes-carousel-inner').length) {
    loadQuotes();
  }
  if ($('#popular-carousel').length) {
    loadVideoCarousel('#popular-carousel', API + '/popular-tutorials');
  }
  if ($('#latest-carousel').length) {
    loadVideoCarousel('#latest-carousel', API + '/latest-videos');
  }
  if ($('#courses-container').length) {
    initCourses();
  }
});

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

// Build 5 star images, "on" up to `star`, "off" after.
function starRating(star) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const state = i <= star ? 'on' : 'off';
    html += '<img src="images/star_' + state + '.png" alt="star ' + state + '" width="15px" />';
  }
  return html;
}

/* ------------------------------------------------------------------ */
/* Quotes (homepage + pricing) — native Bootstrap carousel            */
/* ------------------------------------------------------------------ */

function quoteItem(quote, isActive) {
  return `
    <div class="carousel-item ${isActive ? 'active' : ''}">
      <div class="row mx-auto align-items-center">
        <div class="col-12 col-sm-2 col-lg-2 offset-lg-1 text-center">
          <img src="${quote.pic_url}" class="d-block align-self-center" alt="${quote.name}" />
        </div>
        <div class="col-12 col-sm-7 offset-sm-2 col-lg-9 offset-lg-0">
          <div class="quote-text">
            <p class="text-white">« ${quote.text} »</p>
            <h4 class="text-white font-weight-bold">${quote.name}</h4>
            <span class="text-white">${quote.title}</span>
          </div>
        </div>
      </div>
    </div>`;
}

function loadQuotes() {
  const $loader = $('#quotes-loader');
  const $inner = $('#quotes-carousel-inner');

  $loader.show();
  $inner.hide();

  $.ajax({ url: API + '/quotes', method: 'GET' })
    .done(function (quotes) {
      $inner.empty();
      quotes.forEach(function (quote, i) {
        $inner.append(quoteItem(quote, i === 0));
      });
    })
    .always(function () {
      $loader.hide();
      $inner.show();
    });
}

/* ------------------------------------------------------------------ */
/* Generic card-by-card video carousel (popular + latest)             */
/* ------------------------------------------------------------------ */

function videoCard(video) {
  const subtitle = video['sub-title'] || video.sub_title || '';
  return `
    <div class="carousel-card d-flex justify-content-center">
      <div class="card">
        <img src="${video.thumb_url}" class="card-img-top" alt="Video thumbnail" />
        <div class="card-img-overlay text-center">
          <img src="images/play.png" alt="Play" width="64px" class="align-self-center play-overlay" />
        </div>
        <div class="card-body">
          <h5 class="card-title font-weight-bold">${video.title}</h5>
          <p class="card-text text-muted">${subtitle}</p>
          <div class="creator d-flex align-items-center">
            <img src="${video.author_pic_url}" alt="Creator of Video" width="30px" class="rounded-circle" />
            <h6 class="pl-3 m-0 main-color">${video.author}</h6>
          </div>
          <div class="info pt-3 d-flex justify-content-between">
            <div class="rating">${starRating(video.star)}</div>
            <span class="main-color">${video.duration}</span>
          </div>
        </div>
      </div>
    </div>`;
}

// Fetch videos, render them in a flex track and wire a card-by-card slider.
function loadVideoCarousel(carouselSelector, apiUrl) {
  const $carousel = $(carouselSelector);
  const $loader = $carousel.find('.loader');
  const $inner = $carousel.find('.carousel-inner');

  $loader.show();
  $inner.hide();

  $.ajax({ url: apiUrl, method: 'GET' })
    .done(function (videos) {
      const $track = $('<div class="carousel-track d-flex"></div>');
      videos.forEach(function (video) {
        $track.append(videoCard(video));
      });
      $inner.empty().append($track);
      setupCardSlider($carousel, $track, videos.length);
    })
    .always(function () {
      $loader.hide();
      $inner.show();
    });
}

// Reusable slider: shows N cards (responsive) and moves ONE card per click.
function setupCardSlider($carousel, $track, total) {
  let index = 0;

  function perView() {
    const w = $(window).width();
    if (w >= 992) return 4;
    if (w >= 576) return 2;
    return 1;
  }

  function render() {
    const pv = perView();
    const slot = 100 / pv;
    $track.children().css({ flex: '0 0 ' + slot + '%', 'max-width': slot + '%' });
    const maxIndex = Math.max(0, total - pv);
    if (index > maxIndex) index = maxIndex;
    if (index < 0) index = 0;
    $track.css('transform', 'translateX(-' + index * slot + '%)');
  }

  $carousel.find('.carousel-control-next').off('click').on('click', function (e) {
    e.preventDefault();
    if (index < total - perView()) {
      index++;
      render();
    }
  });

  $carousel.find('.carousel-control-prev').off('click').on('click', function (e) {
    e.preventDefault();
    if (index > 0) {
      index--;
      render();
    }
  });

  $(window).on('resize', render);
  render();
}

/* ------------------------------------------------------------------ */
/* Courses page — search + topic + sort filters                       */
/* ------------------------------------------------------------------ */

function courseCard(course) {
  const subtitle = course.sub_title || course['sub-title'] || '';
  return `
    <div class="col-12 col-sm-4 col-lg-3 d-flex justify-content-center">
      <div class="card">
        <img src="${course.thumb_url}" class="card-img-top" alt="Video thumbnail" />
        <div class="card-img-overlay text-center">
          <img src="images/play.png" alt="Play" width="64px" class="align-self-center play-overlay" />
        </div>
        <div class="card-body">
          <h5 class="card-title font-weight-bold">${course.title}</h5>
          <p class="card-text text-muted">${subtitle}</p>
          <div class="creator d-flex align-items-center">
            <img src="${course.author_pic_url}" alt="Creator of Video" width="30px" class="rounded-circle" />
            <h6 class="pl-3 m-0 main-color">${course.author}</h6>
          </div>
          <div class="info pt-3 d-flex justify-content-between">
            <div class="rating">${starRating(course.star)}</div>
            <span class="main-color">${course.duration}</span>
          </div>
        </div>
      </div>
    </div>`;
}

function initCourses() {
  const state = { q: '', topic: '', sort: '' };
  let menusBuilt = false;

  function buildMenu(menuSelector, labelSelector, items, onSelect) {
    const $menu = $(menuSelector).empty();
    items.forEach(function (item) {
      $menu.append('<a class="dropdown-item" href="#" data-value="' + item + '">' + item + '</a>');
    });
    $menu.find('a').on('click', function (e) {
      e.preventDefault();
      $(labelSelector).text($(this).text());
      onSelect($(this).data('value'));
    });
  }

  function fetchCourses() {
    const $loader = $('#courses-loader');
    const $container = $('#courses-container');
    const $count = $('#video-count');

    $loader.show();
    $container.hide();
    $count.text('');

    // Only send the params that are set.
    const params = {};
    if (state.q) params.q = state.q;
    if (state.topic) params.topic = state.topic;
    if (state.sort) params.sort = state.sort;

    $.ajax({ url: API + '/courses', method: 'GET', data: params })
      .done(function (data) {
        // Build the dynamic dropdowns and seed the search box once.
        if (!menusBuilt) {
          if (typeof data.q === 'string') {
            $('#search-keywords').val(data.q);
            state.q = data.q;
          }
          if (data.topic) $('#selected-topic').text(data.topic);
          if (data.sort) $('#selected-sort').text(data.sort);
          buildMenu('#topic-dropdown-menu', '#selected-topic', data.topics || [], function (value) {
            state.topic = value;
            fetchCourses();
          });
          buildMenu('#sort-dropdown-menu', '#selected-sort', data.sorts || [], function (value) {
            state.sort = value;
            fetchCourses();
          });
          menusBuilt = true;
        }

        const courses = data.courses || [];
        $count.text(courses.length + ' video' + (courses.length === 1 ? '' : 's'));
        $container.empty();
        courses.forEach(function (course) {
          $container.append(courseCard(course));
        });
      })
      .always(function () {
        $loader.hide();
        $container.show();
      });
  }

  // Re-query whenever the keywords change.
  $('#search-keywords').on('input', function () {
    state.q = $(this).val();
    fetchCourses();
  });

  fetchCourses();
}
