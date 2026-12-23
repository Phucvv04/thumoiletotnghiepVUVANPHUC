/* =============================================================
   CẤU HÌNH SỰ KIỆN — CHỈNH SỬA NHANH TẠI ĐÂY
   ============================================================= */
const EVENT_CONFIG = {
  title: 'Lễ Tốt Nghiệp — Vũ Văn Phúc',
  graduateName: 'Vũ Văn Phúc',
  university: 'Trường Đại học Công nghệ GTVT',
  major: 'Ngành Hệ thống thông tin (2022 – 2026)',
  // Thời gian theo múi giờ Việt Nam (UTC+7)
  dateISO: '2026-12-26T15:30:00+07:00',
  endISO: '2026-12-26T17:00:00+07:00',
  location: 'Hội trường lớn tòa A2, Trường Đại học Công nghệ GTVT',
  mapsUrl: 'https://maps.app.goo.gl/qaKVdRXpxQG6GkcV6',
  phone: '0379587911',
  // (Tuỳ chọn) Đường dẫn file nhạc nền MP3 của bạn, ví dụ: 'assets/audio/background.mp3'
  // Để trống '' để dùng giai điệu piano nhẹ nhàng (Web Audio API) mặc định, không phát sinh lỗi 404.
  musicFile: 'assets/audio/cohenvoithanhxuan.mp3',
  description:
    'Phúc xin cảm ơn và trân trọng bạn đã dành chút thời gian quý báu của mình đến tham dự buổi lễ tốt nghiệp của mình ngày hôm nay. Liên hệ: 0379587911.',
};

/* =============================================================
   TIỆN ÍCH CHUNG (Toast & Format số)
   ============================================================= */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2800);
}

function pad2(num) {
  return String(num).padStart(2, '0');
}

function toICSDateUTC(isoString) {
  return new Date(isoString).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/* =============================================================
   1. HEADER, SCROLL PROGRESS & MOBILE MENU
   ============================================================= */
const siteHeader = document.getElementById('siteHeader');
const scrollProgress = document.getElementById('scrollProgress');
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

function handleScrollUI() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  if (siteHeader) {
    siteHeader.classList.toggle('is-scrolled', scrollTop > 24);
  }

  if (scrollProgress && maxScroll > 0) {
    const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
    scrollProgress.style.width = `${pct}%`;
  }
}

window.addEventListener('scroll', handleScrollUI, { passive: true });
handleScrollUI();

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.classList.remove('is-active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =============================================================
   2. SCROLL REVEAL ANIMATION (Hiệu ứng cuộn mượt mà)
   ============================================================= */
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

/* =============================================================
   3. ĐỒNG HỒ ĐẾM NGƯỢC (Real-time Countdown)
   ============================================================= */
const cdDays = document.getElementById('cdDays');
const cdHours = document.getElementById('cdHours');
const cdMinutes = document.getElementById('cdMinutes');
const cdSeconds = document.getElementById('cdSeconds');
const countdownStatus = document.getElementById('countdownStatus');

const targetTime = new Date(EVENT_CONFIG.dateISO).getTime();
const endTime = new Date(EVENT_CONFIG.endISO).getTime();
let lastSecond = null;

function updateCountdown() {
  if (!cdDays || !cdHours || !cdMinutes || !cdSeconds) return;

  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    cdDays.textContent = '00';
    cdHours.textContent = '00';
    cdMinutes.textContent = '00';
    cdSeconds.textContent = '00';

    if (countdownStatus) {
      countdownStatus.textContent =
        now <= endTime
          ? 'Buổi lễ tốt nghiệp đang diễn ra — Hẹn gặp bạn tại Hội trường lớn tòa A2!'
          : 'Cảm ơn bạn đã chung vui cùng Vũ Văn Phúc trong ngày lễ tốt nghiệp!';
    }
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  cdDays.textContent = pad2(days);
  cdHours.textContent = pad2(hours);
  cdMinutes.textContent = pad2(minutes);
  cdSeconds.textContent = pad2(seconds);

  if (lastSecond !== seconds) {
    cdSeconds.classList.remove('tick');
    // Force reflow nhẹ để kích hoạt lại animation
    void cdSeconds.offsetWidth;
    cdSeconds.classList.add('tick');
    lastSecond = seconds;
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* =============================================================
   4. THÊM SỰ KIỆN VÀO GOOGLE CALENDAR
   ============================================================= */
function buildGoogleCalendarUrl() {
  const start = toICSDateUTC(EVENT_CONFIG.dateISO);
  const end = toICSDateUTC(EVENT_CONFIG.endISO);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENT_CONFIG.title,
    dates: `${start}/${end}`,
    details: `${EVENT_CONFIG.description}\n\nChỉ đường: ${EVENT_CONFIG.mapsUrl}`,
    location: EVENT_CONFIG.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const gcalBtnFooter = document.getElementById('gcalBtnFooter');
if (gcalBtnFooter) {
  gcalBtnFooter.href = buildGoogleCalendarUrl();
}

/* =============================================================
   5. SAO CHÉP SỐ ĐIỆN THOẠI
   ============================================================= */
const copyPhoneBtn = document.getElementById('copyPhoneBtn');
if (copyPhoneBtn) {
  copyPhoneBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.phone);
      showToast(`Đã sao chép số ${EVENT_CONFIG.phone}`);
    } catch {
      const temp = document.createElement('input');
      temp.value = EVENT_CONFIG.phone;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      showToast(`Đã sao chép số ${EVENT_CONFIG.phone}`);
    }
  });
}

/* =============================================================
   6. THƯ VIỆN ẢNH LIGHTBOX (Hỗ trợ bàn phím & vuốt cảm ứng)
   ============================================================= */
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentPhotoIndex = 0;
let touchStartX = 0;

function renderLightboxPhoto(index) {
  const item = galleryItems[index];
  if (!item || !lightboxImg) return;
  const img = item.querySelector('img');
  if (!img) return;

  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || img.alt;
  if (lightboxCounter) lightboxCounter.textContent = `${index + 1} / ${galleryItems.length}`;
}

function openLightbox(index) {
  if (!lightbox || !galleryItems.length) return;
  currentPhotoIndex = (index + galleryItems.length) % galleryItems.length;
  renderLightboxPhoto(currentPhotoIndex);
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function showRelativePhoto(delta) {
  currentPhotoIndex = (currentPhotoIndex + delta + galleryItems.length) % galleryItems.length;
  renderLightboxPhoto(currentPhotoIndex);
}

galleryItems.forEach((item, idx) => {
  const trigger = item.querySelector('.gallery-trigger');
  if (trigger) {
    trigger.addEventListener('click', () => openLightbox(idx));
  }
});

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener('click', () => showRelativePhoto(-1));
if (lightboxNext) lightboxNext.addEventListener('click', () => showRelativePhoto(1));

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (e) => {
      const diffX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diffX) > 48) {
        showRelativePhoto(diffX > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );
}

document.addEventListener('keydown', (e) => {
  if (!lightbox || !lightbox.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showRelativePhoto(-1);
  if (e.key === 'ArrowRight') showRelativePhoto(1);
});

/* =============================================================
   7. NHẠC NỀN NHẸ NHÀNG (Ưu tiên file MP3, tự fallback Web Audio Piano)
   ============================================================= */
const bgAudio = document.getElementById('bgAudio');
const musicToggle = document.getElementById('musicToggle');
const openInviteBtn = document.getElementById('openInviteBtn');

let isMusicPlaying = false;
let userManuallyMuted = false;
let audioMode = null; // 'mp3' | 'synth'
let synthCtx = null;
let synthMaster = null;
let synthInterval = null;
let chordIndex = 0;

// Vòng hợp âm piano êm dịu (Fmaj7 - Em7 - Dm7 - Cmaj7)
const AMBIENT_CHORDS = [
  [174.61, 220.0, 261.63, 329.63, 392.0],
  [164.81, 196.0, 246.94, 293.66, 392.0],
  [146.83, 220.0, 261.63, 329.63, 349.23],
  [130.81, 196.0, 246.94, 261.63, 329.63],
];

function playSoftNote(ctx, freq, startAt, duration, gainPeak) {
  const osc = ctx.createOscillator();
  const oscWarm = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startAt);

  oscWarm.type = 'triangle';
  oscWarm.frequency.setValueAtTime(freq * 2, startAt);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1100, startAt);
  filter.Q.setValueAtTime(0.7, startAt);

  const warmGain = ctx.createGain();
  warmGain.gain.setValueAtTime(0.14, startAt);

  env.gain.setValueAtTime(0.0001, startAt);
  env.gain.linearRampToValueAtTime(gainPeak, startAt + 0.08);
  env.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  osc.connect(filter);
  oscWarm.connect(warmGain);
  warmGain.connect(filter);
  filter.connect(env);
  env.connect(synthMaster);

  osc.start(startAt);
  oscWarm.start(startAt);
  osc.stop(startAt + duration + 0.05);
  oscWarm.stop(startAt + duration + 0.05);
}

function scheduleAmbientChord() {
  if (!synthCtx || synthCtx.state !== 'running') return;
  const chord = AMBIENT_CHORDS[chordIndex % AMBIENT_CHORDS.length];
  const baseTime = synthCtx.currentTime + 0.05;

  chord.forEach((freq, i) => {
    const startAt = baseTime + i * 0.42;
    playSoftNote(synthCtx, freq, startAt, 3.6, i === 0 ? 0.14 : 0.085);
  });

  // Nốt giai điệu điểm xuyết nhẹ trên cao
  const melodyFreq = chord[chord.length - 1] * 2;
  playSoftNote(synthCtx, melodyFreq, baseTime + 2.2, 2.4, 0.045);

  chordIndex += 1;
}

function startSynthLoopIfRunning() {
  if (!synthCtx || synthCtx.state !== 'running' || userManuallyMuted) return false;
  synthMaster.gain.cancelScheduledValues(synthCtx.currentTime);
  synthMaster.gain.linearRampToValueAtTime(0.55, synthCtx.currentTime + 0.6);

  if (!synthInterval) {
    scheduleAmbientChord();
    synthInterval = setInterval(scheduleAmbientChord, 4200);
  }
  audioMode = 'synth';
  setMusicUI(true);
  detachAutoplayUnlock();
  return true;
}

function startAmbientSynth() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;

  if (!synthCtx) {
    synthCtx = new AudioCtx();
    synthMaster = synthCtx.createGain();
    synthMaster.gain.setValueAtTime(0.0001, synthCtx.currentTime);
    synthMaster.connect(synthCtx.destination);
    synthCtx.onstatechange = () => {
      if (synthCtx.state === 'running' && !userManuallyMuted) {
        startSynthLoopIfRunning();
      } else if (synthCtx.state !== 'running' && audioMode === 'synth') {
        setMusicUI(false);
      }
    };
  }

  if (synthCtx.state === 'suspended') {
    synthCtx.resume().then(() => {
      startSynthLoopIfRunning();
    }).catch(() => {});
  }

  return startSynthLoopIfRunning();
}

function stopAmbientSynth() {
  clearInterval(synthInterval);
  synthInterval = null;
  if (synthCtx && synthMaster) {
    synthMaster.gain.cancelScheduledValues(synthCtx.currentTime);
    synthMaster.gain.linearRampToValueAtTime(0.0001, synthCtx.currentTime + 0.35);
  }
}

function setMusicUI(playing) {
  isMusicPlaying = playing;
  if (!musicToggle) return;
  musicToggle.classList.toggle('is-playing', playing);
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? 'Tắt nhạc nền' : 'Bật nhạc nền nhẹ nhàng');
}

async function startMusic(silentIfBlocked = false) {
  if (isMusicPlaying) return;

  // Nếu bạn đã khai báo EVENT_CONFIG.musicFile -> ưu tiên phát file MP3 đó
  if (bgAudio && EVENT_CONFIG.musicFile) {
    try {
      if (!bgAudio.getAttribute('src')) {
        bgAudio.setAttribute('src', EVENT_CONFIG.musicFile);
      }
      bgAudio.loop = true;
      bgAudio.volume = 0.45;
      await bgAudio.play();
      audioMode = 'mp3';
      setMusicUI(true);
      detachAutoplayUnlock();
      return;
    } catch {
      // Nếu trình duyệt chặn autoplay MP3 hoặc file lỗi -> tự động thử Web Audio / chờ thao tác chạm đầu tiên
      if (silentIfBlocked) return;
    }
  }

  // Phát piano Web Audio (nếu trình duyệt cho phép ngay sẽ chạy lập tức, nếu không sẽ tự chạy ở thao tác chạm đầu tiên)
  const started = startAmbientSynth();
  if (!started && !silentIfBlocked && !(window.AudioContext || window.webkitAudioContext)) {
    showToast('Trình duyệt không hỗ trợ phát nhạc nền');
  }
}

function stopMusic() {
  if (audioMode === 'mp3' && bgAudio) {
    bgAudio.pause();
  } else if (audioMode === 'synth') {
    stopAmbientSynth();
  }
  setMusicUI(false);
}

// Tự động mở khóa âm thanh ngay ở lần chạm / nhấn / cuộn đầu tiên trên trang
const UNLOCK_EVENTS = ['pointerdown', 'touchstart', 'click', 'keydown'];

function handleFirstGesture(e) {
  if (userManuallyMuted || isMusicPlaying) {
    detachAutoplayUnlock();
    return;
  }
  if (e.target && typeof e.target.closest === 'function' && e.target.closest('#musicToggle')) {
    return;
  }
  startMusic(true);
}

function detachAutoplayUnlock() {
  UNLOCK_EVENTS.forEach((evt) => {
    document.removeEventListener(evt, handleFirstGesture, true);
  });
}

function attachAutoplayUnlock() {
  UNLOCK_EVENTS.forEach((evt) => {
    document.addEventListener(evt, handleFirstGesture, { capture: true, passive: true });
  });
}

// Thử tự động phát ngay khi mở trang, đồng thời gắn listener dự phòng cho Chrome/Safari/iOS
attachAutoplayUnlock();
startMusic(true);
window.addEventListener('load', () => {
  if (!userManuallyMuted && !isMusicPlaying) {
    startMusic(true);
  }
});

// Tự phát tiếp khi quay lại tab nếu người xem chưa chủ động bấm tắt
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !userManuallyMuted && !isMusicPlaying) {
    startMusic(true);
  }
});

if (musicToggle) {
  musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
      userManuallyMuted = true;
      detachAutoplayUnlock();
      stopMusic();
      showToast('Đã tắt nhạc nền');
    } else {
      userManuallyMuted = false;
      startMusic(false);
      showToast('Đã bật nhạc nền nhẹ nhàng');
    }
  });
}

// Nút "Mở thiệp mời": cuộn mượt xuống bức thư và đảm bảo nhạc nền đã bật
if (openInviteBtn) {
  openInviteBtn.addEventListener('click', () => {
    const invitationSection = document.getElementById('invitation');
    if (invitationSection) {
      invitationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (!userManuallyMuted && !isMusicPlaying) {
      startMusic(true);
    }
  });
}
