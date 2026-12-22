/* גרסה מקוצרת לתצוגה. הרצף: פתיחה (שקף 1.1) > שני מסכי תוכן > נסיעה > ארבע שאלות > סיכום (שקף 1.5).
   הלומדה עצמה מציגה רק את הפתיחה והסיכום. כל השאר מונח מעליה, ולכן מסך הקלדת השם ומסך הנסיעות לא נראים. */
(function () {
  var STEPS = [
    { slide: '1.1', id: '5oE0AorZa8h' },
    { page: '../screens/basic-concepts.html', title: 'מושגים בסיסיים' },
    { page: '../screens/phoenix-zahir.html', title: 'מה הוא ביטוח הפניקס זהיר?' },
    { page: '../screens/ride.html', title: 'נסיעה' },
    { page: '../game/index.html?list=shiri2,dana,oren,legal&clean', title: 'משחק מונית הכסף', music: true },
    { slide: '1.5', id: '6GFz9Gylfqx' }
  ];
  var LAST = STEPS.length - 1, step = 0, frame = null, busy = false, leaving = false;

  function current() { try { return DS.windowManager.getCurrentWindowSlide().id; } catch (e) { return null; } }
  function setMoney(n) { try { GetPlayer().SetVar('money', n); } catch (e) {} }

  /* סאונד: כפתור אחד לכל הגרסה. בזמן המשחק מוזיקת הלומדה שותקת, כי למשחק יש מוזיקה משלו */
  function muted() { try { return localStorage.getItem('taxi-muted') === '1'; } catch (e) { return false; } }
  function lomdaVolume() {
    var on = !muted() && !STEPS[step].music;
    // onToggleVolume רק מחליפה בין קול לשקט, ולכן קוראים לה רק כשהמצב באמת צריך להשתנות
    try { if ((DS.appState.getVolume() > 0) !== on) { DS.appState.onToggleVolume(); } GetPlayer().SetVar('isMuted', muted()); } catch (e) {}
  }
  window.taxiMuted = muted;
  window.taxiMute = function () {
    try { localStorage.setItem('taxi-muted', muted() ? '0' : '1'); } catch (e) {}
    lomdaVolume(); return muted();
  };

  /* שכבה כהה שמכסה את שקפי הלומדה שלא שייכים לגרסה הזו */
  var cover = document.createElement('div');
  cover.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#050a24;opacity:0;pointer-events:none;transition:opacity .45s ease';
  document.body.appendChild(cover);
  function hide(on) {
    cover.style.transition = on ? 'none' : 'opacity .45s ease';
    cover.style.opacity = on ? '1' : '0'; cover.style.pointerEvents = on ? 'auto' : 'none';
  }

  /* מסך חדש נטען מתחת לעין, ונכנס בעמעום מעל הקודם רק כשהוא מוכן */
  function open(s) {
    var old = frame, f = document.createElement('iframe');
    busy = true;
    f.src = s.page + (s.page.indexOf('?') < 0 ? '?' : '&') + 'v=' + Date.now();
    f.allow = 'autoplay; fullscreen'; f.title = s.title; f.className = 'taxi';
    f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483001;background:#050a24;opacity:0;transition:opacity .45s ease';
    f.onload = function () {
      setTimeout(function () {
        f.style.opacity = '1'; busy = false; f.focus();
        if (old) { setTimeout(function () { old.remove(); }, 500); }
      }, 200);
    };
    document.body.appendChild(f); frame = f;
  }
  function close() {
    var fs = document.querySelectorAll('iframe.taxi'); frame = null; busy = true;
    setTimeout(function () {
      fs.forEach(function (x) { x.style.opacity = '0'; }); hide(false);
      setTimeout(function () { fs.forEach(function (x) { x.remove(); }); busy = false; }, 500);
    }, 650);
  }

  function go(n) {
    step = n; lomdaVolume();
    if (n === 0) { setMoney(0); try { sessionStorage.removeItem('taxi-music-pos'); } catch (e) {} }
    if (STEPS[n].page) { hide(true); open(STEPS[n]); return; }
    // שקף של הלומדה: נחשף רק אחרי שהוא באמת מוצג
    hide(true); leaving = true; try { GetPlayer().jumpToSlide(STEPS[n].slide); } catch (e) {}
  }
  // נקראות מתוך המסכים: המשך, חזרה, בית
  window.taxiDone = function () { if (!busy && STEPS[step].page) { go(step + 1); } };
  window.taxiGo = function () { if (!busy && STEPS[step].page) { go(step - 1); } };
  window.taxiHome = function () { if (!busy) { go(0); } };

  (function tick() {
    var id = current(), s = STEPS[step];
    if (id && s.slide) {
      if (leaving) { if (id === s.id) { leaving = false; close(); } }
      // הלומדה ניסתה לעבור לבד: מהפתיחה ממשיכים למסך הראשון, מהסיכום מתחילים מחדש
      else if (id !== s.id && /^[0-9A-Za-z]{11}$/.test(id)) {
        // אם השתיקו או הפעילו קול בכפתור של הלומדה, הבחירה ממשיכה לשאר המסכים
        try { localStorage.setItem('taxi-muted', DS.appState.getVolume() > 0 ? '0' : '1'); } catch (e) {}
        go(step === LAST ? 0 : 1);
      }
    }
    requestAnimationFrame(tick);
  })();

  /* טעינה מראש ברקע, כדי שהמעברים יהיו חלקים גם מהענן */
  window.addEventListener('load', function () {
    setTimeout(function () {
      ['../screens/basic-concepts.html', '../screens/phoenix-zahir.html', '../screens/ride.html',
        '../screens/img/screen-bg.png', '../screens/img/accident.jpg', '../screens/img/cut-own.png', '../screens/img/cut-other.png',
        '../screens/img/cut-people.png', '../screens/img/holo-car.mp4', '../screens/img/teen-anim.webm', '../screens/img/teen-end.png',
        'story_content/video_5XKY11WZclt_9_160_1920x1080.mp4', '../game/clips/shiri2.mp4', '../game/clips/shiri2-end.jpg',
        '../game/assets/plate.js', '../game/assets/window.js', '../game/assets/city.js'
      ].reduce(function (p, u) { return p.then(function () { return fetch(u).then(function (r) { return r.blob(); }).catch(function () {}); }); }, Promise.resolve());
    }, 2500);
  });
})();
