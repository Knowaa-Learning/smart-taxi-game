/* גרסת תצוגה: בכל שקף שאלה של הלומדה, המשחק החדש מוצג מעל השאלה הישנה.
   כשהשאלה במשחק נגמרת ("ממשיכים בנסיעה"), הלומדה ממשיכה לאן שהשאלה המקורית הייתה ממשיכה:
   לשקף הבא באותו פרק, או חזרה למסך הנסיעות (1.4).
   זו תצוגה לאישור בלבד. ההטמעה הסופית נעשית ב-Storyline עם Web Object. */
(function () {
  // מזהה השקף בלומדה -> השאלה במשחק, ולאן ממשיכים אחריה
  var Q = {
    '6kZKYGvKMHl': ['dana', '2.5'],   '5mGZXPQ6N6c': ['noam', '1.4', 'card_1'],
    '5t8luuzbjQu': ['elinor', '3.5'], '5xo1nN08O6a': ['oren', '1.4', 'card_2'],
    '6fWA0Jbb0P5': ['yarden', '4.5'], '5cYx4eyfyuc': ['roi', '4.6'],
    '5s4NaBAFhEB': ['legal', '4.7'],  '6FC4IYl59oH': ['shiri2', '1.4', 'card_3'],
    '6CzcXIAEkJk': ['talia', '5.5'],  '6Pny05EubLD': ['shiri', '5.6'],
    '6fQRjt8pU03': ['shani', '1.4', 'card_4'],
    // מסכי התוכן החדשים (סקיצות), במקום מסכי התוכן הישנים
    '6mY9DV9TQlh': ['../screens/basic-concepts.html', '2.3'],
    '5aElujifQDR': ['../screens/phoenix-zahir.html', '2.4']
  };
  var GAME = '../game/index.html';
  var frame = null, shown = null;

  function current() {
    try { return DS.windowManager.getCurrentWindowSlide().id; } catch (e) { return null; }
  }
  function hush() { // השאלה הישנה ממשיכה לרוץ מתחת, בלי קול
    document.querySelectorAll('audio,video').forEach(function (m) { if (!frame || !frame.contains(m)) { m.pause(); } });
  }
  /* מעבר חלק: המסך הקודם נשאר מעל הלומדה עד שהמסך החדש נטען, ואז החדש נכנס בעמעום.
     ככה לא רואים לרגע את השקף הישן של הלומדה בין מסך למסך */
  function open(id) {
    var q = Q[id], old = frame;
    shown = id;
    var page = q[0].indexOf('../') === 0;
    var f = document.createElement('iframe');
    f.src = page ? encodeURI(q[0]) + '?v=' + Date.now() : GAME + '?q=' + q[0] + '&clean&v=' + Date.now();
    f.allow = 'autoplay; fullscreen';
    f.setAttribute('title', page ? 'מסך תוכן' : 'משחק מונית הכסף');
    f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483001;background:#050a24;opacity:0;transition:opacity .45s ease';
    f.onload = function () {
      setTimeout(function () {
        f.style.opacity = '1';
        if (old) { setTimeout(function () { old.remove(); }, 500); }
      }, 200);
    };
    document.body.appendChild(f);
    frame = f;
  }
  /* שכבה כהה שמכסה את השקף הישן ברגע שהוא מתחיל להופיע, עד שהמסך החדש עולה מעליה */
  var cover = document.createElement('div');
  cover.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#050a24;opacity:0;pointer-events:none;transition:opacity .45s ease';
  document.body.appendChild(cover);
  function all() { return document.querySelectorAll('iframe[title="מסך תוכן"],iframe[title="משחק מונית הכסף"]'); }
  function close() {
    // יציאה לשקף רגיל של הלומדה: מחכים שהשקף יוצג, ואז המסך והשכבה נעלמים בעמעום
    var fs = all();
    frame = null;
    setTimeout(function () {
      fs.forEach(function (x) { x.style.transition = 'opacity .45s ease'; x.style.opacity = '0'; });
      cover.style.transition = 'opacity .45s ease'; cover.style.opacity = '0';
      setTimeout(function () { fs.forEach(function (x) { x.remove(); }); }, 500);
    }, 650);
  }
  // נקרא כשמסיימים מסך: ממשיכים לאן שהשקף המקורי היה ממשיך. המסך הנוכחי נשאר עד שהבא מוכן
  window.taxiDone = function () {
    var q = Q[shown];
    // בשאלה האחרונה של פרק מסמנים שהנסיעה הושלמה, כדי שמסך הנסיעות יפתח את הבאה
    if (q && q[2]) { try { GetPlayer().SetVar(q[2], true); } catch (e) {} }
    if (q) { try { GetPlayer().jumpToSlide(q[1]); } catch (e) {} }
  };
  // מעבר לשקף מסוים (חץ אחורה, כפתור הבית)
  window.taxiGo = function (n) { try { GetPlayer().jumpToSlide(n); } catch (e) {} };
  window.taxiHome = function () { window.taxiGo('1.4'); };
  // בודקים בכל פריים (ולא פעם בשלוש עשיריות שנייה), כדי לכסות את השקף הישן לפני שרואים אותו
  var lastId = null;
  (function tick() {
    var id = current();
    if (id !== lastId) {
      lastId = id;
      if (Q[id]) { cover.style.transition = 'none'; cover.style.opacity = '1'; if (shown !== id) { open(id); } }
      else { if (frame || all().length) { close(); } shown = null; }
    }
    if (frame) { hush(); }
    requestAnimationFrame(tick);
  })();
})();
