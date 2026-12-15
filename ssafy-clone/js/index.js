$(function () {

  const track = $('#sliderTrack');
  const cards = track.children('.learning-list');
  const perView = 3;
  let index = 0;

  function updateSlide() {
    const maxIndex = cards.length - perView;
    if (index < 0) index = 0;
    if (index > maxIndex) index = maxIndex;

    const cardW = cards.eq(0).outerWidth();
    const gap = parseInt(track.css('gap')) || 0;
    const move = index * (cardW + gap);
    track.css('transform', 'translateX(-' + move + 'px)');
  }

  $('#slideNext').on('click', function () {
    index++;
    updateSlide();
  });

  $('#slidePrev').on('click', function () {
    index--;
    updateSlide();
  });

  $(window).on('resize', updateSlide);
  updateSlide();

  $('.gnb').hover(
    function () {
      $('#gnbPanel').stop().slideDown(200);
      $('.gnb .depth').stop().fadeIn(200);
    },
    function () {
      $('#gnbPanel').stop().slideUp(200);
      $('.gnb .depth').stop().fadeOut(200);
    }
  );

});
