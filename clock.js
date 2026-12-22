function relativeLabel(diffMinutes) {
  if (diffMinutes === 0) return 'same time';
  var abs = Math.abs(diffMinutes);
  var h = Math.floor(abs / 60);
  var m = abs % 60;
  var parts = [];
  if (h) parts.push(h + 'h');
  if (m) parts.push(m + 'm');
  return parts.join(' ') + (diffMinutes > 0 ? ' ahead' : ' behind');
}

function tzOffsetMinutes(tz, now) {
  var f = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric',
    day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric'
  });
  var p = {};
  f.formatToParts(now).forEach(function (x) { p[x.type] = +x.value; });
  var asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUtc - Math.floor(now.getTime() / 1000) * 1000) / 60000);
}

function updateClock(el) {
  var tz = el.getAttribute('data-tz');
  var now = new Date();
  var time = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).format(now);
  var diff = tzOffsetMinutes(tz, now) + now.getTimezoneOffset();
  el.textContent = time + ' ';
  var rel = document.createElement('span');
  rel.className = 'muted';
  rel.textContent = '- ' + relativeLabel(diff);
  el.appendChild(rel);
}

if (typeof module !== 'undefined') {
  module.exports = { relativeLabel: relativeLabel };
} else {
  document.querySelectorAll('time[data-tz]').forEach(function (el) {
    try {
      updateClock(el);
      setInterval(function () { updateClock(el); }, 30000);
    } catch (e) { /* keep the static fallback text */ }
  });
}
