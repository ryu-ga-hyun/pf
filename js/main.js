
// 다크 모드 토글
$('#modetoggle, #mobile-modetoggle').click(function () {
  $('body').toggleClass('dark');
});

//햄버거 토글
$('.hamburger').click(function () {
  $(this).toggleClass('on');
  if ($(this).hasClass('on')) {
    $('.mobile-header .item').stop(true, true).slideDown();
    $('header').addClass('scroll');
  } else {
    $('.mobile-header .item').stop(true, true).slideUp();
    $('header').removeClass('scroll');
  }
})

// 햄버거 메뉴 안 버튼 클릭 시 메뉴 닫기
$('.mobile-header .item [data-animation-scroll="true"], #mobile-modetoggle').click(function () {
  const hamburger = $('.hamburger');
  const menu = $('.mobile-header .item');
  const header = $('header');

  // 메뉴 닫기
  menu.stop(true, true).slideUp();

  // 햄버거 아이콘 원래 상태
  hamburger.removeClass('on');

  // 헤더 클래스 초기화
  header.removeClass('scroll');
});

// 커서 애니메이션
$('a, button').mouseenter(function () {
  $('.cursor').addClass('on')
})
$('a, button').mouseleave(function () {
  $('.cursor').removeClass('on')
})


document.addEventListener('DOMContentLoaded', function () {
  // a 링크 새 탭으로 열기
  document.querySelectorAll("a").forEach(a => {
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });

  // 고탑 버튼
  const goTopButtons = document.querySelectorAll('#gotop, .gotop');
  goTopButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 스크롤 이동
  const animationMove = function (selector) {
    const targetEl = document.querySelector(selector)
    const bsy = window.scrollY
    const tsy = targetEl.getBoundingClientRect().top + bsy
    window.scrollTo({
      top: tsy,
      behavior: 'smooth'
    })
  }
  const scrollMove = document.querySelectorAll('[data-animation-scroll="true"]')
  for (let i = 0; i < scrollMove.length; i++) {
    scrollMove[i].addEventListener('click', function () {
      const target = this.dataset.target
      animationMove(target)
    })
  }

  // AOS 초기화
  AOS.init({
    once: false,
    offset: 120,
    startEvent: 'load'
  });

  // 스크롤 부드럽게
  const lenis = new Lenis({
    duration: 1.2,
    lerp: 0.1,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
    smoothWheel: true,
    smoothTouch: false,
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // 스크롤 텍스트 클립 애니메이션
  const textElements = gsap.utils.toArray('.about .title .title-box h5');
  textElements.forEach(text => {
    gsap.to(text, {
      backgroundSize: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: text,
        start: 'center 90%',
        end: 'center 30%',
        scrub: true,
      },
    });
  });

  // 커서
  const cursor = document.querySelector('.cursor');
  document.addEventListener('mousemove', function (e) {
    cursor.style.top = `${e.clientY}px`
    cursor.style.left = `${e.clientX}px`
    cursor.animate({
      top: `${e.clientY}px`, left: `${e.clientX}px`
    }, 1000)
  });

  // 헤더 백그라운드 블러
  window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 10) {
      header.classList.add("scroll");
    } else {
      header.classList.remove("scroll");
    }
  });

  // 헤더 숨기기/보이기
  let lastScroll = 0;
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    const scrollBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight;

    if (scrollBottom) {
      header.classList.remove("hide");
      header.classList.add("show");
    } else if (currentScroll > lastScroll) {
      header.classList.remove("show");
      header.classList.add("hide");
    } else {
      header.classList.remove("hide");
      header.classList.add("show");
    }

    lastScroll = currentScroll;
  });

  // 워크 섹션 스티키 메뉴 숨기기/보이기
  const sticky = document.querySelector(".work .inner>ul");

  let lastScrollSticky = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    const stickyStart = sticky.getBoundingClientRect().top + window.scrollY - 56;

    if (currentScroll >= stickyStart) {
      if (currentScroll > lastScrollSticky) {
        sticky.classList.add("hide");
        sticky.classList.remove("show");
      } else {
        sticky.classList.add("show");
        sticky.classList.remove("hide");
      }
    } else {
      sticky.classList.remove("hide", "show");
    }

    lastScrollSticky = currentScroll;
  });
  // 스크롤 바이닐 애니메이션
  gsap.to(".vinyl .img", {
    rotate: 360,
    transformOrigin: "50% 50%",
    ease: "none",
    scrollTrigger: {
      trigger: ".vinyl .img",
      start: "top 80%",
      end: "bottom 20%",
      scrub: true,
    }
  });

  // ScrollTrigger 새로고침
  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

  // 탭 메뉴
  const buttons = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');

  // 페이지 로드 시 첫 번째 탭 활성화
  const firstButton = buttons[0];
  firstButton.classList.add('active');
  document.querySelector(firstButton.dataset.target).classList.add('active');

  buttons.forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault();

      // 모든 버튼과 콘텐츠 초기화
      buttons.forEach(btn => btn.classList.remove('active'));
      contents.forEach(content => content.classList.remove('active'));

      // 클릭한 버튼 활성화
      this.classList.add('active');
      document.querySelector(this.dataset.target).classList.add('active');

      // 스크롤 이동
      if (this.dataset.tabTarget) {
        const targetEl = document.querySelector(this.dataset.tabTarget);
        const bsy = window.scrollY;
        const tsy = targetEl.getBoundingClientRect().top + bsy;
        window.scrollTo({
          top: tsy,
          behavior: 'smooth'
        });
      }
    });
  });


});


