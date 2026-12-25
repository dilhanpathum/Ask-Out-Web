(function () {
  var ENDPOINT = 'https://formsubmit.co/ajax/dilhan.jayasiri@gmail.com';
  var STORAGE_KEY = 'dp_yes_page_notified';

  function getReachedFrom() {
    var ref = document.referrer || '';
    if (ref.indexOf('propose.html') !== -1) return 'Said YES straight away on "Do You Love Me?"';
    if (ref.indexOf('date.html') !== -1) return 'Said YES to a Date!';
    if (ref.indexOf('no-still-hate.html') !== -1) return 'Said "No" on "Still Hate Me?"';
    if (ref.indexOf('no-final.html') !== -1) return 'Reached from the Final Page!';
    return 'Opened the final page directly';
  }

  function getDevice() {
    var ua = navigator.userAgent || '';
    var type = /Mobi|Android|iPhone/i.test(ua)
      ? 'Mobile'
      : /iPad|Tablet/i.test(ua)
      ? 'Tablet'
      : 'Desktop';
    return type + ' (' + window.innerWidth + 'x' + window.innerHeight + ')';
  }

  function getBrowser() {
    var ua = navigator.userAgent || '';
    if (/Edg\//.test(ua)) return 'Microsoft Edge';
    if (/OPR\//.test(ua)) return 'Opera';
    if (/Chrome\//.test(ua)) return 'Chrome';
    if (/Safari\//.test(ua)) return 'Safari';
    if (/Firefox\//.test(ua)) return 'Firefox';
    return 'Unknown browser';
  }

  function getVisitTime() {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Colombo',
        dateStyle: 'full',
        timeStyle: 'medium'
      }).format(new Date()) + ' (IST)';
    } catch (e) {
      return new Date().toLocaleString();
    }
  }

  function sendNotification() {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') return;
    } catch (e) {}

    fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: '💖 Tharindi reached the last page!',
        _template: 'table',
        _captcha: 'false',
        Message: 'Someone special (Tharindi) just landed on "I Love You Too!" 💖',
        'How She Got There': getReachedFrom(),
        Time: getVisitTime(),
        Device: getDevice(),
        Browser: getBrowser(),
        'Page URL': window.location.href
      }),
      keepalive: true
    })
      .then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok) throw new Error((data && data.message) || ('HTTP ' + res.status));
          if (data && (data.success === 'true' || data.success === true)) {
            try {
              sessionStorage.setItem(STORAGE_KEY, '1');
            } catch (e) {}
          }
          console.info('[notify.js] Notification response:', data);
        });
      })
      .catch(function (err) {
        console.warn('[notify.js] Could not send notification:', err);
      });
  }

  if (document.readyState === 'complete') {
    setTimeout(sendNotification, 250);
  } else {
    window.addEventListener('load', function () {
      setTimeout(sendNotification, 250);
    });
  }
})();
