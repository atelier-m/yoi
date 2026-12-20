// ハンバーガーメニュー
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("header-nav");

const compactNav = window.matchMedia("(max-width: 1023px)");

// PC版のナビゲーションの配置位置を保持
const desktopNavNext = menu.nextElementSibling;

const menuIsOpen = () => toggle.getAttribute("aria-expanded") === "true";

// メニューの開閉とアクセシビリティ制御
function setMenuState(isOpen, returnFocus = false) {
  toggle.classList.toggle("is-open", isOpen);
  menu.classList.toggle("is-open", isOpen);

  menu.inert = compactNav.matches && !isOpen;

  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute(
    "aria-label",
    isOpen ? "メニューを閉じる" : "メニューを開く",
  );

  if (returnFocus && compactNav.matches) {
    toggle.focus({ preventScroll: true });
  }
}

// 画面サイズ変更時の表示制御
function syncBreakpoints() {
  setMenuState(false);

  toggle.hidden = !compactNav.matches;

  // スマホでは開閉ボタンの後にナビを配置
  if (compactNav.matches) {
    if (toggle.nextElementSibling !== menu) {
      toggle.after(menu);
    }
  } else {
    // PC・タブレットでは元の配置に戻す
    if (desktopNavNext && menu.nextElementSibling !== desktopNavNext) {
      desktopNavNext.before(menu);
    }
  }
}

// ハンバーガーボタンで開閉
toggle.addEventListener("click", () => {
  if (!compactNav.matches) return;

  setMenuState(!menuIsOpen());

  toggle.focus({ preventScroll: true });
});

// ナビゲーション選択時に閉じる
menu.addEventListener("click", (event) => {
  if (event.target.closest("a") && menuIsOpen()) {
    setMenuState(false);
  }
});

// メニュー外のクリックで閉じる
document.addEventListener("click", (event) => {
  if (menuIsOpen() && !toggle.closest(".site-header").contains(event.target)) {
    setMenuState(false);
  }
});

// Escキーで閉じる
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuIsOpen()) {
    event.preventDefault();
    setMenuState(false, true);
  }
});

// 画面幅変更時の監視
compactNav.addEventListener("change", syncBreakpoints);

// 初期状態
syncBreakpoints();

// Strength スクロール表示
const strengthItems = document.querySelectorAll(".strength__item");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  },
);

strengthItems.forEach((item) => observer.observe(item));

// 各セクションの見出しのスクロール表示
const sectionHeadings = document.querySelectorAll(
  ".section__label, .section__title, .menu-heading__en, .menu-heading__title, .reserve__title",
);

sectionHeadings.forEach((heading) => {
  heading.classList.add("heading-reveal");
  observer.observe(heading);
});

// Concept 写真のマスクアニメーション
const conceptVisual = document.querySelector(".concept__visual");

if (conceptVisual) {
  conceptVisual.classList.add("concept-reveal");
  observer.observe(conceptVisual);
}

// Service 時間差アニメーション
const serviceItems = document.querySelectorAll(".service__list li");

serviceItems.forEach((item, index) => {
  item.classList.add("service-reveal");
  item.style.transitionDelay = `${index * 0.15}s`;
  observer.observe(item);
});

// Service 写真のアニメーション
const serviceImage = document.querySelector(".service__image");

if (serviceImage) {
  serviceImage.classList.add("service-image-reveal");
  observer.observe(serviceImage);
}

// Menu & Area ゴールドの装飾
const menuDivider = document.querySelector(".menu__divider");

if (menuDivider) {
  menuDivider.classList.add("menu-divider-reveal");
  observer.observe(menuDivider);
}

// Menu & Area カードの時間差アニメーション
const menuOverviewItems = document.querySelectorAll(".menu-overview__item");

menuOverviewItems.forEach((item, index) => {
  item.classList.add("menu-reveal");
  item.style.transitionDelay = `${index * 0.25}s`;
  observer.observe(item);
});

// Menu & Area 詳細ボタン
const menuDetailLink = document.querySelector(".menu__detail-link");

if (menuDetailLink) {
  menuDetailLink.classList.add("menu-button-reveal");
  observer.observe(menuDetailLink);
}

// Profile 写真のアニメーション
const profileImage = document.querySelector(".profile__img");

if (profileImage) {
  profileImage.classList.add("profile-image-reveal");
  observer.observe(profileImage);
}

// Profile 家紋・名前・紹介文のアニメーション
const profileText = document.querySelector(".profile__text");

if (profileText) {
  profileText.classList.add("profile-text-reveal");
  observer.observe(profileText);
}

// Style 写真の時間差アニメーション
const styleImages = document.querySelectorAll(".style__img");

styleImages.forEach((image, index) => {
  image.classList.add("style-reveal");
  image.style.setProperty("--reveal-delay", `${index * 0.25}s`);
  observer.observe(image);
});

// Style 背景装飾のアニメーション
const styleSection = document.querySelector(".style");

if (styleSection) {
  styleSection.classList.add("style-decoration-reveal");
  observer.observe(styleSection);
}

// Voice 装飾ラインとリード文のアニメーション
const voiceHead = document.querySelector(".voice .section-head");

if (voiceHead) {
  voiceHead.classList.add("voice-head-reveal");
  observer.observe(voiceHead);
}

// Voice スライダー全体のアニメーション
const voiceSlider = document.querySelector(".voice-slider");

if (voiceSlider) {
  voiceSlider.classList.add("voice-slider-reveal");
  observer.observe(voiceSlider);
}

// セクション境界画像のアニメーション
const sectionDivider = document.querySelector(".section-divider");

if (sectionDivider) {
  sectionDivider.classList.add("section-divider-reveal");
  observer.observe(sectionDivider);
}

// Reserve 締めくくりのアニメーション
const reserveContent = document.querySelector(".reserve > .container");

if (reserveContent) {
  reserveContent.classList.add("reserve-reveal");
  observer.observe(reserveContent);
}

// Menu Hero アニメーション
const menuHero = document.querySelector(".menu-hero");

if (menuHero) {
  menuHero.classList.add("menu-hero-reveal");
  observer.observe(menuHero);
}

// 大人の着付け 上部の装飾
const menuDecorations = document.querySelectorAll(".adult__decoration");

menuDecorations.forEach((decoration) => {
  decoration.classList.add("menu-decoration-reveal");
  observer.observe(decoration);
});

// 着付けメニュー 七宝文様のアニメーション
const shippoSections = document.querySelectorAll(
  ".menu-section--adult, .menu-section--children",
);

shippoSections.forEach((section) => {
  section.classList.add("shippo-reveal");
  observer.observe(section);
});

// 着付けメニュー 料金一覧
const dressingMenuLists = document.querySelectorAll(
  ".menu-section--adult .menu-list, .menu-section--children .menu-list",
);

dressingMenuLists.forEach((list) => {
  const items = list.querySelectorAll(".menu-item");

  items.forEach((item, index) => {
    item.classList.add("dressing-menu-reveal");
    item.style.setProperty("--menu-delay", `${index * 0.15}s`);
    observer.observe(item);
  });
});

// 着付けメニュー 写真
const dressingMenuImages = document.querySelectorAll(".menu-layout__image");

dressingMenuImages.forEach((image) => {
  image.classList.add("menu-image-reveal");
  observer.observe(image);
});

// 追加料金カードのアニメーション
const usageItems = document.querySelectorAll(".usage-item");

usageItems.forEach((item) => {
  item.classList.add("usage-reveal");
  observer.observe(item);
});

// 出張対応エリア 背景装飾
const areaDetail = document.querySelector(".area-detail");

if (areaDetail) {
  areaDetail.classList.add("area-detail-reveal");
  observer.observe(areaDetail);
}

// 出張対応エリア 導入文・地図・出張費・注意事項
const areaDetailElements = document.querySelectorAll(
  ".area-detail__lead, .area-detail__map, .area-detail__fee, .area-detail__notice",
);

areaDetailElements.forEach((element) => {
  element.classList.add("area-detail-content-reveal");
  observer.observe(element);
});

// 出張対応エリア 小見出し
const areaDetailHeadings = document.querySelectorAll(".area-detail__heading");

areaDetailHeadings.forEach((heading) => {
  heading.classList.add("area-detail-heading-reveal");
  observer.observe(heading);
});

// 対応地域の順次表示
const areaDetailRegions = document.querySelectorAll(".area-detail__list li");

areaDetailRegions.forEach((region, index) => {
  region.classList.add("area-detail-region-reveal");
  region.style.setProperty("--region-delay", `${index * 0.18}s`);
  observer.observe(region);
});

// スタイルギャラリーのライトボックス
const lightboxImages = document.querySelectorAll(".js-lightbox");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
if (
  lightboxImages.length &&
  lightbox &&
  lightboxImg &&
  lightboxClose &&
  lightboxPrev &&
  lightboxNext
) {
  let currentIndex = 0;
  let lastFocusedElement = null;

  const imageList = Array.from(lightboxImages).map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  function updateLightboxImage() {
    lightboxImg.src = imageList[currentIndex].src;
    lightboxImg.alt = imageList[currentIndex].alt;
  }

  function openLightbox(index) {
    lastFocusedElement = lightboxImages[index];
    currentIndex = index;
    updateLightboxImage();

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");

    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");

    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }

    lightbox.setAttribute("aria-hidden", "true");
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + imageList.length) % imageList.length;
    updateLightboxImage();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % imageList.length;
    updateLightboxImage();
  }

  lightboxImages.forEach((img, index) => {
    img.addEventListener("click", () => openLightbox(index));

    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", showPrev);
  lightboxNext.addEventListener("click", showNext);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ライトボックスのキーボード操作
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      closeLightbox();
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showPrev();
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      showNext();
    }

    // フォーカストラップ
    if (e.key === "Tab") {
      const focusableElements = [lightboxClose, lightboxPrev, lightboxNext];

      const currentFocus = focusableElements.indexOf(document.activeElement);

      const nextFocus = e.shiftKey
        ? currentFocus <= 0
          ? focusableElements.length - 1
          : currentFocus - 1
        : (currentFocus + 1) % focusableElements.length;

      e.preventDefault();
      focusableElements[nextFocus].focus();
    }
  });
}

//Voice Slider
const voiceTrack = document.querySelector(".voice-slider__track");
const voiceCards = Array.from(document.querySelectorAll(".voice-card"));
const voiceDots = document.querySelectorAll(".voice-slider__dot");

if (voiceTrack && voiceCards.length && voiceDots.length) {
  const cardCount = voiceCards.length;
  let currentIndex = 0;
  let currentPosition = cardCount;

  // 循環表示用のカードを複製
  const createClone = (card) => {
    const clone = card.cloneNode(true);

    clone.classList.remove("is-active");
    clone.setAttribute("aria-hidden", "true");
    clone.setAttribute("inert", "");

    return clone;
  };

  const beforeCards = voiceCards.map(createClone);
  const afterCards = voiceCards.map(createClone);

  voiceTrack.prepend(...beforeCards);
  voiceTrack.append(...afterCards);

  const allCards = [...beforeCards, ...voiceCards, ...afterCards];

  // カードを中央に配置
  const updateVoiceSlider = (animate = true) => {
    const activeCard = allCards[currentPosition];
    const viewport = voiceTrack.parentElement;

    if (!activeCard || !viewport) return;

    const viewportCenter = viewport.clientWidth / 2;
    const cardCenter = activeCard.offsetLeft + activeCard.offsetWidth / 2;

    voiceTrack.style.transition = animate ? "" : "none";
    voiceTrack.style.transform = `translateX(${viewportCenter - cardCenter}px)`;

    allCards.forEach((card, index) => {
      card.classList.toggle("is-active", index === currentPosition);
    });

    voiceDots.forEach((dot, index) => {
      const isActive = index === currentIndex;

      dot.classList.toggle("is-active", isActive);

      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });

    if (!animate) {
      void voiceTrack.offsetWidth;
      voiceTrack.style.transition = "";
    }
  };

  // 複製位置から本来の位置へ戻す
  const resetVoicePosition = () => {
    currentPosition = cardCount + currentIndex;
    updateVoiceSlider(false);
  };

  // ドットボタンによる切り替え
  voiceDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      if (index === currentIndex) return;

      resetVoicePosition();

      let distance = index - currentIndex;

      if (distance > cardCount / 2) {
        distance -= cardCount;
      } else if (distance < -cardCount / 2) {
        distance += cardCount;
      }

      currentIndex = index;
      currentPosition += distance;

      updateVoiceSlider();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        resetVoicePosition();
      }
    });
  });

  // アニメーション終了後に循環位置を調整
  voiceTrack.addEventListener("transitionend", (event) => {
    if (event.target === voiceTrack && event.propertyName === "transform") {
      resetVoicePosition();
    }
  });

  // 画面幅変更時の再調整
  window.addEventListener("resize", resetVoicePosition);

  // 初期表示
  updateVoiceSlider(false);
}

/* =========================
   Header / Fixed LINE
   表示・アクセシビリティ制御
========================= */

const reserveSection = document.querySelector("#reserve");
const fixedLineButton = document.querySelector(".fixed-line");
const siteHeader = document.querySelector(".site-header");
const heroSection = document.querySelector("main > .hero");

let keyboardNavigation = false;
let visibilityFrame = 0;

// ヘッダー・固定LINEの表示状態を更新
function updateVisibility() {
  visibilityFrame = 0;

  const heroPassed =
    !heroSection || window.scrollY >= heroSection.offsetHeight * 0.7;

  const reserveRect = reserveSection?.getBoundingClientRect();

  const isReserveVisible =
    reserveRect &&
    reserveRect.top < window.innerHeight &&
    reserveRect.bottom > 0;

  const showHeader =
    (heroPassed && !isReserveVisible) ||
    keyboardNavigation ||
    menuIsOpen() ||
    siteHeader.contains(document.activeElement);

  siteHeader.classList.toggle("is-hidden", !showHeader);
  siteHeader.inert = !showHeader;

  // 固定LINEボタン
  if (fixedLineButton) {
    const showFixedLine =
      window.scrollY > 200 && !isReserveVisible && !menuIsOpen();

    fixedLineButton.classList.toggle("is-hidden", !showFixedLine);

    fixedLineButton.inert = !showFixedLine;
  }
}

// 描画タイミングに合わせて更新
function scheduleVisibilityUpdate() {
  if (!visibilityFrame) {
    visibilityFrame = window.requestAnimationFrame(updateVisibility);
  }
}

// キーボード操作時はヘッダーを表示
document.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;

  if (document.querySelector(".lightbox.is-open")) return;

  keyboardNavigation = true;

  if (visibilityFrame) {
    window.cancelAnimationFrame(visibilityFrame);
  }

  updateVisibility();
});

// マウス・タッチ操作に戻った場合
document.addEventListener("pointerdown", (event) => {
  if (!siteHeader.contains(event.target)) {
    keyboardNavigation = false;
    scheduleVisibilityUpdate();
  }
});

// メニュー開閉時・フォーカス移動時
document.addEventListener("click", scheduleVisibilityUpdate);
document.addEventListener("focusin", scheduleVisibilityUpdate);
document.addEventListener("focusout", scheduleVisibilityUpdate);

compactNav.addEventListener("change", scheduleVisibilityUpdate);

// スクロール・画面サイズ変更
window.addEventListener("scroll", scheduleVisibilityUpdate, {
  passive: true,
});

window.addEventListener("resize", scheduleVisibilityUpdate);
window.addEventListener("load", scheduleVisibilityUpdate);
window.addEventListener("pageshow", scheduleVisibilityUpdate);

// コンテンツの高さが変化した場合
if ("ResizeObserver" in window) {
  const visibilityObserver = new ResizeObserver(scheduleVisibilityUpdate);

  visibilityObserver.observe(document.body);
}

// 初期状態
updateVisibility();

// ヒーロータイトルの一文字ずつ表示
document.querySelectorAll(".hero__title > span").forEach((line, lineIndex) => {
  const characters = Array.from(line.textContent);
  const offset = lineIndex === 0 ? 0 : 5;

  line.textContent = "";

  characters.forEach((character, index) => {
    const letter = document.createElement("span");

    letter.className = "hero__letter";
    letter.textContent = character;
    letter.style.animationDelay = `${(offset + index) * 0.17}s`;

    line.appendChild(letter);
  });
});

/* =========================
   Flow / FAQ - Animation
========================= */
// Flow 番号と縦ラインの連続アニメーション
const flowList = document.querySelector(".flow__list");

if (flowList) {
  flowList.classList.add("flow-reveal");

  const flowItems = flowList.querySelectorAll(".flow__item");

  flowItems.forEach((item, index) => {
    item.style.setProperty("--flow-delay", `${index * 0.7}s`);
  });

  observer.observe(flowList);
}

// FAQ 導入文のアニメーション
const faqLead = document.querySelector(".faq__lead");

if (faqLead) {
  faqLead.classList.add("faq-lead-reveal");
  observer.observe(faqLead);
}

// FAQ 質問・回答の時間差アニメーション
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item, index) => {
  item.classList.add("faq-reveal");
  item.style.setProperty("--faq-delay", `${index * 0.25}s`);
  observer.observe(item);
});

// FAQ 補足文のアニメーション
const faqNote = document.querySelector(".faq__note");

if (faqNote) {
  faqNote.classList.add("faq-note-reveal");
  observer.observe(faqNote);
}
