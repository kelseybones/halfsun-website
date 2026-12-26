/* @ds-bundle: {"format":4,"namespace":"Ember","components":[{"name":"Button"},{"name":"IconButton"},{"name":"Icon"},{"name":"Chip"},{"name":"SegmentedControl"},{"name":"ProgressBar"},{"name":"SegmentedProgress"},{"name":"LevelBadge"},{"name":"Card"},{"name":"StatTile"},{"name":"ListGroup"},{"name":"ListRow"},{"name":"Switch"},{"name":"QuestRow"},{"name":"AttributeRow"},{"name":"MoodPicker"},{"name":"DayStrip"},{"name":"TextField"},{"name":"TabBar"},{"name":"Toast"},{"name":"Sheet"},{"name":"SectionLabel"},{"name":"Logo"},{"name":"SunProgress"},{"name":"AppleButton"},{"name":"Tabs"},{"name":"Select"},{"name":"SelectRow"},{"name":"TimeRow"},{"name":"ProgressRow"},{"name":"NavBar"},{"name":"ActionBar"},{"name":"Banner"},{"name":"EmptyState"},{"name":"StreakLink"},{"name":"NotificationPreview"},{"name":"DisclosureRow"},{"name":"SunMark"}]} */
(function () {
  // React is read when a component renders, so the bundle can load before React.
  function h() { return window.React.createElement.apply(null, arguments); }
  function useState(v) { return window.React.useState(v); }
  var R = { useRef: function (v) { return window.React.useRef(v); } };

  // Controlled when a value is passed, otherwise the component keeps its own.
  function useValue(value, fallback) {
    var s = useState(fallback);
    return [value != null ? value : s[0], s[1]];
  }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  var PATHS = {
    today: [['circle', { cx: 12, cy: 12, r: 4 }], ['path', { d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' }]],
    stats: [['path', { d: 'M5 20V12M12 20V5M19 20v-9' }]],
    journal: [['path', { d: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z' }], ['path', { d: 'M9 9h6M9 13h4' }]],
    you: [['circle', { cx: 12, cy: 8, r: 4 }], ['path', { d: 'M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6' }]],
    plus: [['path', { d: 'M12 5v14M5 12h14' }]],
    back: [['path', { d: 'M15 5l-7 7 7 7' }]],
    chevron: [['path', { d: 'M9 5l7 7-7 7' }]],
    close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
    check: [['path', { d: 'M5 12l5 5 9-10' }]],
    more: [['path', { d: 'M5 12h.01M12 12h.01M19 12h.01' }]],
    flame: [['path', { d: 'M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 2.5 2.5 3 4 1-2 0-5 0-8z' }]],
    bell: [['path', { d: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4z' }], ['path', { d: 'M10 21h4' }]],
    trophy: [['path', { d: 'M8 4h8v5a4 4 0 0 1-8 0z' }], ['path', { d: 'M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8' }]],
    calendar: [['path', { d: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4' }]],
    shield: [['path', { d: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z' }]],
    undo: [['path', { d: 'M9 14L4 9l5-5' }], ['path', { d: 'M4 9h10a6 6 0 0 1 0 12h-3' }]],
    pause: [['path', { d: 'M9 5v14M15 5v14' }]],
    play: [['path', { d: 'M7 5l12 7-12 7z' }]],
    search: [['circle', { cx: 11, cy: 11, r: 6 }], ['path', { d: 'M15.5 15.5L20 20' }]],
    alert: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 7.5v5M12 16.2h.01' }]],
    expand: [['path', { d: 'M6 9l6 6 6-6' }]]
  };

  var FILLED = {
    today: [['circle', { cx: 12, cy: 12, r: 5, fill: 'currentColor' }], ['path', { d: 'M12 1.5v2.5M12 20v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M1.5 12H4M20 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8' }]],
    stats: [['rect', { x: 3.5, y: 11, width: 4, height: 9.5, rx: 1.2, fill: 'currentColor', stroke: 'none' }], ['rect', { x: 10, y: 3.5, width: 4, height: 17, rx: 1.2, fill: 'currentColor', stroke: 'none' }], ['rect', { x: 16.5, y: 9, width: 4, height: 11.5, rx: 1.2, fill: 'currentColor', stroke: 'none' }]],
    journal: [['path', { d: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z', fill: 'currentColor' }], ['path', { d: 'M9 9h6M9 13h4', stroke: 'var(--ground)' }]],
    you: [['circle', { cx: 12, cy: 8, r: 4.2, fill: 'currentColor' }], ['path', { d: 'M3.8 21c1.5-4.2 4.6-6.3 8.2-6.3s6.7 2.1 8.2 6.3z', fill: 'currentColor' }]]
  };

  function Icon(p) {
    var size = p.size || 22;
    var src = (p.filled && FILLED[p.name]) || PATHS[p.name] || [];
    var kids = src.map(function (e, i) { return h(e[0], Object.assign({ key: i }, e[1])); });
    var a11y = p.label ? { role: 'img', 'aria-label': p.label } : { 'aria-hidden': 'true' };
    var sw = p.name === 'more' ? 3 : (p.strokeWidth || 1.75);
    return h('svg', Object.assign({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round', focusable: 'false', style: p.style }, a11y), kids);
  }

  function Button(p) {
    var cls = cx('em-btn', 'em-btn--' + (p.variant || 'primary'), p.size && p.size !== 'md' && 'em-btn--' + p.size, p.fullWidth && 'em-btn--full', p.className);
    var kids = [
      p.loading ? h('span', { key: 'i', className: 'em-spin', 'aria-hidden': 'true' }) : p.icon && h(Icon, { key: 'i', name: p.icon, size: p.size === 'sm' ? 16 : 18 }),
      h('span', { key: 't' }, p.children)];
    if (p.href && !p.disabled && !p.loading) return h('a', { className: cls, href: p.href, onClick: p.onClick, style: p.style }, kids);
    return h('button', { type: p.type || 'button', className: cls, onClick: p.loading ? undefined : p.onClick, disabled: p.disabled, 'aria-busy': p.loading ? true : undefined, 'aria-disabled': p.loading ? true : undefined, style: p.style }, kids);
  }

  // Apple's own button. In the real app this is the system control, so its look is not ours to change.
  function AppleButton(p) {
    var label = p.label || 'Continue with Apple';
    if (p.href) return h('a', { className: 'em-apple', href: p.href, onClick: p.onClick }, label);
    return h('button', { type: 'button', className: 'em-apple', onClick: p.onClick }, label);
  }

  // Google's own button. The built app uses Google's artwork, which carries the G logo.
  function GoogleButton(p) {
    var label = p.label || 'Continue with Google';
    if (p.href) return h('a', { className: 'em-apple em-google', href: p.href, onClick: p.onClick }, label);
    return h('button', { type: 'button', className: 'em-apple em-google', onClick: p.onClick }, label);
  }

  // Every place that asks someone to sign in shows the same three ways, in the same order.
  function SignInOptions(p) {
    return h('div', { className: 'em-signin' },
      h(AppleButton, { onClick: p.onApple, href: p.appleHref }),
      h(GoogleButton, { onClick: p.onGoogle, href: p.googleHref }),
      h(Button, { variant: 'secondary', size: 'lg', fullWidth: true, onClick: p.onEmail, href: p.emailHref }, 'Continue with email'));
  }

  // A quest's days, one mark each: 1 done, 0 missed, t today, . still to come. The hint says the same in words.
  function DayMarks(p) {
    var days = String(p.days || '').split(''), cols = days.length > 14 ? 15 : days.length || 1;
    var done = days.filter(function (d) { return d === '1'; }).length, missed = days.filter(function (d) { return d === '0'; }).length;
    return h('div', { className: 'em-row em-row--still em-row--progress' },
      h('span', { className: 'em-row__line' }, h('span', null, p.label), p.note && h('span', { className: 'body-sm', style: MUTED }, p.note)),
      h('span', { className: 'em-days', 'aria-hidden': 'true', style: { gridTemplateColumns: 'repeat(' + cols + ', minmax(0, 1fr))' } }, days.map(function (d, i) {
        return h('span', { key: i, className: { '1': 'is-done', '0': 'is-missed', t: 'is-today' }[d] });
      })),
      h('span', { className: 'em-row__hint em-days__hint' }, p.hint || done + ' done, ' + missed + ' missed'));
  }

  function IconButton(p) {
    var cls = cx('em-icon-btn', p.plain && 'em-icon-btn--plain');
    var icon = h(Icon, { name: p.icon, size: p.iconSize || 18 });
    if (p.href && !p.disabled) return h('a', { className: cls, href: p.href, 'aria-label': p.label, onClick: p.onClick, style: p.style }, icon);
    return h('button', { type: 'button', className: cls, 'aria-label': p.label, onClick: p.onClick, disabled: p.disabled, style: p.style }, icon);
  }

  function Chip(p) {
    return h('button', { type: 'button', className: 'em-chip', 'aria-pressed': !!p.selected, disabled: p.disabled, onClick: p.onClick }, p.children);
  }

  var MUTED = { color: 'var(--ink-muted)' };
  var uid = 0;
  function useId(given, prefix) {
    var r = R.useRef(null); if (!r.current) r.current = prefix + (++uid);
    return given || r.current;
  }

  function SegmentedControl(p) {
    var opts = p.options || [], id = useId(null, 'em-s-');
    var v = useValue(p.value, p.defaultValue != null ? p.defaultValue : opts[0]), val = v[0];
    var seg = h('div', { className: cx('em-seg', p.fullWidth && 'em-seg--full'), role: 'group', 'aria-label': p.showLabel ? undefined : p.label, 'aria-labelledby': p.showLabel ? id : undefined }, opts.map(function (o) {
      return h('button', { key: o, type: 'button', 'aria-pressed': o === val, disabled: p.disabled, onClick: function () { v[1](o); p.onChange && p.onChange(o); } }, o);
    }));
    if (!p.showLabel) return seg;
    return h('div', { className: 'em-field' }, h('span', { id: id, className: 'subhead', style: MUTED }, p.label), seg);
  }

  // Underlined tabs: switch between whole pages of content. Arrow keys move between them.
  function Tabs(p) {
    var opts = p.options || [], pre = p.idPrefix || 'em-tab-';
    var v = useValue(p.value, p.defaultValue != null ? p.defaultValue : opts[0]), val = v[0];
    function pick(o) { v[1](o); p.onChange && p.onChange(o); }
    function keys(e) {
      var i = opts.indexOf(val), n = opts.length;
      var to = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i + n - 1) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
      if (to < 0) return;
      e.preventDefault(); pick(opts[to]); e.currentTarget.children[to].focus();
    }
    return h('div', { className: 'em-tabs', role: 'tablist', 'aria-label': p.label, onKeyDown: keys }, opts.map(function (o) {
      var on = o === val;
      return h('button', { key: o, type: 'button', role: 'tab', id: pre + o, 'aria-selected': on, 'aria-controls': p.panelId, tabIndex: on ? 0 : -1, onClick: function () { pick(o); } }, o);
    }));
  }

  function ProgressBar(p) {
    var pct = Math.max(0, Math.min(100, ((p.value || 0) / (p.max || 100)) * 100));
    var col = p.tone === 'accent' ? 'var(--accent)' : 'var(--ink)';
    return h('span', { className: 'em-bar', role: 'progressbar', 'aria-label': p.label, 'aria-valuemin': 0, 'aria-valuemax': p.max || 100, 'aria-valuenow': p.value || 0, style: { height: (p.height || 6) + 'px' } },
      h('span', { style: { width: pct + '%', background: col } }));
  }

  function SegmentedProgress(p) {
    var total = p.total || 6, done = p.done || 0, segs = [];
    for (var i = 0; i < total; i++) segs.push(h('span', { key: i, className: i < done ? 'is-on' : '' }));
    return h('div', { className: 'em-segs', role: 'progressbar', 'aria-label': p.label || 'Quests done today', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': done, 'aria-valuetext': done + ' of ' + total, style: { gridTemplateColumns: 'repeat(' + total + ', minmax(0, 1fr))' } }, segs);
  }

  function LevelBadge(p) {
    var size = p.size || 116;
    var big = size >= 80;
    return h('span', { className: 'em-level', style: { width: size, height: size }, role: 'img', 'aria-label': 'Level ' + p.level },
      big && h('span', { style: { font: '600 13px/16px var(--font-sans)', color: 'var(--on-accent)' }, 'aria-hidden': 'true' }, 'Level'),
      h('span', { 'aria-hidden': 'true', style: { fontFamily: 'var(--font-display)', fontStretch: '125%', fontWeight: 850, fontSize: Math.round(size * (big ? 0.46 : 0.4)) + 'px', lineHeight: 0.95 } }, p.level));
  }

  function Card(p) {
    return h('div', { className: 'em-card', style: Object.assign({ padding: p.padding == null ? 16 : p.padding }, p.style) }, p.children);
  }

  function StatTile(p) {
    var col = p.tone === 'streak' ? 'var(--streak)' : 'var(--ink)';
    return h(p.href ? 'a' : 'div', { className: cx('em-stat', p.href && 'em-stat--link'), href: p.href },
      h('span', { className: 'display-md', style: { color: col } }, p.value),
      h('span', { className: 'body-sm em-stat__label' }, p.label, p.href ? h(Icon, { name: 'chevron', size: 16 }) : null));
  }

  function SectionLabel(p) {
    return h(p.as || 'h2', { className: 'subhead', style: Object.assign({ color: 'var(--ink-muted)' }, p.spaced ? { margin: '24px 0 8px' } : null, p.style) }, p.children);
  }

  function ListGroup(p) { return h('div', { className: 'em-group', role: p.role }, p.children); }

  function rowText(p) {
    return h('span', { className: 'em-row__text' }, h('span', { 'aria-live': p.live ? 'polite' : undefined }, p.label), p.hint && h('span', { className: 'em-row__hint' }, p.hint));
  }

  // Swipe a row left to show its actions, as in Mail. The browser's own sideways scroll does the moving.
  // Actions stay out of the tab order until they show, so whatever they do must also be reachable by tapping the row.
  var openSwipe = null;
  function SwipeRow(p) {
    var ref = R.useRef(null), s = useState(false), open = s[0];
    function shut(now) { var el = ref.current; if (el) el.scrollTo({ left: 0, behavior: now || calm() ? 'auto' : 'smooth' }); }
    function calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    window.React.useEffect(function () {
      var el = ref.current, drag = null, moved = false;
      function scrolled() {
        var on = el.scrollLeft > 24; s[1](on);
        if (on && openSwipe !== shut) { if (openSwipe) openSwipe(); openSwipe = shut; }
        if (!on && openSwipe === shut) openSwipe = null;
      }
      function away(e) { if (el.scrollLeft > 0 && !el.contains(e.target)) shut(); }
      function key(e) { if (e.key === 'Escape' && el.scrollLeft > 0) shut(); }
      // A mouse can't swipe, so it drags.
      function down(e) { moved = false; if (e.pointerType === 'mouse' && e.button === 0) drag = { x: e.clientX, from: el.scrollLeft }; }
      function move(e) {
        if (!drag) return; var d = drag.x - e.clientX;
        if (Math.abs(d) > 6) { moved = true; el.style.scrollSnapType = 'none'; }
        if (moved) el.scrollLeft = drag.from + d;
      }
      function up() {
        if (!drag) return; drag = null; if (!moved) return;
        var max = el.scrollWidth - el.clientWidth; el.scrollTo({ left: el.scrollLeft > max / 2 ? max : 0, behavior: calm() ? 'auto' : 'smooth' });
        setTimeout(function () { el.style.scrollSnapType = ''; }, 300);
      }
      // A tap on an open row closes it instead of following the link.
      function click(e) { if (moved || (el.scrollLeft > 24 && !e.target.closest('.em-swipe__actions'))) { e.preventDefault(); e.stopPropagation(); if (!moved) shut(); moved = false; } }
      function still(e) { e.preventDefault(); }
      var on = [[el, 'scroll', scrolled], [el, 'pointerdown', down], [el, 'dragstart', still], [window, 'pointermove', move], [window, 'pointerup', up], [document, 'pointerdown', away], [document, 'keydown', key]];
      on.forEach(function (o) { o[0].addEventListener(o[1], o[2]); }); el.addEventListener('click', click, true);
      return function () { on.forEach(function (o) { o[0].removeEventListener(o[1], o[2]); }); el.removeEventListener('click', click, true); if (openSwipe === shut) openSwipe = null; };
    }, []);
    return h('div', { ref: ref, role: p.role, className: cx('em-swipe', p.flush && 'em-swipe--flush') }, h('div', { className: 'em-swipe__row' }, p.children),
      h('div', { className: 'em-swipe__actions', 'aria-hidden': open ? undefined : true }, p.actions.map(function (a) {
        return h('button', { key: a.label, type: 'button', tabIndex: open ? 0 : -1, 'aria-label': a.label + ' ' + p.name, className: cx('em-swipe__btn', a.danger && 'em-swipe__btn--danger'), onClick: function () { shut(true); a.onPick && a.onPick(); } }, a.label);
      })));
  }
  function hasSwipe(p) { return !!(p.actions && p.actions.length); }
  function swipe(row, p, name, role) { return hasSwipe(p) ? h(SwipeRow, { actions: p.actions, name: name, role: role, flush: !!role }, row) : row; }

  function ListRow(p) {
    var tap = p.href || p.onClick, chev = tap && p.chevron !== false;
    var right = p.value || chev ? h('span', { className: 'em-row__value' }, p.value, chev ? h(Icon, { name: 'chevron', size: 16 }) : null) : null;
    if (p.actionLabel) right = h(Button, { variant: 'quiet', size: 'sm', onClick: p.onAction }, p.actionLabel);
    var cls = cx('em-row', p.danger && 'em-row--danger', p.align === 'center' && !right && 'em-row--center', p.actionLabel && 'em-row--control', !tap && 'em-row--still');
    if (p.href) return swipe(h('a', { className: cls, href: p.href, onClick: p.onClick }, rowText(p), right), p, p.label);
    return swipe(h(p.onClick ? 'button' : 'div', { type: p.onClick ? 'button' : undefined, className: cls, onClick: p.onClick }, rowText(p), right), p, p.label);
  }

  // A row that shows how far along something is: a quest's days, the next achievement.
  function ProgressRow(p) {
    return h('div', { className: 'em-row em-row--still em-row--progress' },
      h('span', { className: 'em-row__line' }, h('span', null, p.label), p.note && h('span', { className: 'body-sm', style: MUTED }, p.note)),
      h(ProgressBar, { value: p.value, max: p.max, label: p.label }));
  }

  function Switch(p) {
    var v = useValue(p.checked, !!p.defaultChecked), on = v[0];
    return h('button', { type: 'button', role: 'switch', 'aria-checked': on, disabled: p.disabled, className: 'em-row em-switch', onClick: function () { v[1](!on); p.onChange && p.onChange(!on); } },
      rowText(p),
      h('span', { className: 'em-switch-track', 'aria-hidden': 'true' }, h('span')));
  }

  function optionTags(opts) {
    return (opts || []).map(function (o) {
      var v = o && o.value != null ? o.value : o, l = o && o.label != null ? o.label : v;
      return h('option', { key: v, value: v }, l);
    });
  }

  function nativeSelect(p, extra) {
    var opts = p.options || [], first = opts[0] && opts[0].value != null ? opts[0].value : opts[0];
    var v = useValue(p.value, p.defaultValue != null ? p.defaultValue : first);
    return h('span', { className: cx('em-select', extra.wrap) },
      h('select', Object.assign({ className: extra.cls, value: v[0], disabled: p.disabled, onChange: function (e) { v[1](e.target.value); p.onChange && p.onChange(e.target.value); } }, extra.attrs), optionTags(opts)),
      h(Icon, { name: 'expand', size: 16 }));
  }

  function fieldNote(p, id) {
    if (p.error) return h('span', { id: id + '-h', className: 'em-field__error', role: 'alert' }, h(Icon, { name: 'alert', size: 16 }), p.error);
    return p.hint ? h('span', { id: id + '-h', className: 'body-sm', style: MUTED }, p.hint) : null;
  }

  // Pick one from a list that is too long, or too wordy, for a SegmentedControl.
  function Select(p) {
    var id = useId(p.id, 'em-p-');
    if (p.compact) return nativeSelect(p, { cls: 'em-inline', attrs: { 'aria-label': p.label } });
    return h('div', { className: 'em-field' },
      h('label', { htmlFor: id, className: 'subhead', style: MUTED }, p.label),
      nativeSelect(p, { cls: 'em-input', wrap: 'em-select--field', attrs: { id: id, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': p.error || p.hint ? id + '-h' : undefined } }),
      fieldNote(p, id));
  }

  function SelectRow(p) {
    return h('label', { className: 'em-row em-row--control em-row--still' }, rowText(p), nativeSelect(p, { cls: 'em-inline', attrs: { 'aria-label': p.label } }));
  }

  function TimeRow(p) {
    var v = useValue(p.value, p.defaultValue);
    return h('label', { className: 'em-row em-row--control em-row--still' }, rowText(p),
      h('input', { type: 'time', className: 'em-inline', 'aria-label': p.ariaLabel || p.label, value: v[0], disabled: p.disabled, onChange: function (e) { v[1](e.target.value); p.onChange && p.onChange(e.target.value); } }));
  }

  function QuestRow(p) {
    var s = useState(!!p.defaultDone);
    var done = p.done != null ? p.done : s[0];
    var toggle = function () { s[1](!done); p.onToggle && p.onToggle(!done); };
    return swipe(h('div', { role: hasSwipe(p) ? undefined : 'listitem', className: cx('em-quest', done && 'is-done') },
      h('button', { type: 'button', role: 'checkbox', 'aria-checked': done, 'aria-label': p.title, className: 'em-check', onClick: toggle },
        h('span', null, done ? h(Icon, { name: 'check', size: 14, strokeWidth: 3 }) : null)),
      h(p.href ? 'a' : 'div', { className: 'em-quest__body', href: p.href },
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
          h('span', { className: 'em-quest__title' }, p.title),
          h('span', { className: 'body-sm', style: { color: 'var(--ink-muted)' } }, [p.attribute, p.when].filter(Boolean).join(' · '))),
        h('span', { className: 'em-quest__xp' }, '+' + p.xp + ' XP'))), p, p.title, 'listitem');
  }

  function AttributeRow(p) {
    return h('li', { className: 'em-attr', style: { listStyle: 'none' } },
      h('span', { className: 'body-lg' }, p.name),
      h(ProgressBar, { value: p.value, max: 100, height: 4, label: p.name + ' ' + p.value + ' of 100' }),
      h('span', { className: 'display-md', style: { fontSize: 18, lineHeight: '22px', textAlign: 'right' } }, p.value),
      h('span', { style: { font: '600 13px/1 var(--font-sans)', color: 'var(--streak)', textAlign: 'right' } }, p.delta != null ? '+' + p.delta : ''));
  }

  var MOODS = ['Low', 'Meh', 'Okay', 'Good', 'Great'];
  var MOOD_TINTS = ['#4A535D', '#6B5A4E', '#A9744F', '#E89A6B', '#F04A3B'];
  function MoodPicker(p) {
    var s = useState(p.defaultValue != null ? p.defaultValue : null);
    var val = p.value != null ? p.value : s[0];
    return h('div', { className: 'em-pick', role: 'group', 'aria-label': p.label || 'Mood', style: { gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' } }, MOODS.map(function (m, i) {
      return h('button', { key: m, type: 'button', className: 'em-tile-btn', 'aria-pressed': val === i, style: { minHeight: 64 }, onClick: function () { s[1](i); p.onChange && p.onChange(i); } },
        h('span', { 'aria-hidden': 'true', style: { width: 12, height: 12, borderRadius: '50%', background: MOOD_TINTS[i], boxShadow: '0 0 0 1px var(--line-strong)' } }),
        h('span', { style: { fontSize: 13, fontWeight: 500 } }, m));
    }));
  }

  // Starts with what is on the tile, so voice control matches it, then the full day and whether there is an entry.
  function dayName(d) {
    var seen = d.weekday + ' ' + d.date, full = d.full ? d.full.replace(' ' + d.date, '') : '';
    return seen + (full && full !== d.weekday ? ', ' + full : '') + (d.missed ? ', missed' : '') + (d.dot ? ', has an entry' : '');
  }

  function DayStrip(p) {
    var days = p.days || [];
    var s = useState(p.defaultValue != null ? p.defaultValue : days.length - 1);
    var val = p.value != null ? p.value : s[0];
    return h('div', { className: 'em-pick', role: 'group', 'aria-label': p.label || 'Day', style: { gridTemplateColumns: 'repeat(' + days.length + ', minmax(0, 1fr))' } }, days.map(function (d, i) {
      return h('button', { key: i, type: 'button', className: cx('em-tile-btn', d.missed && 'is-missed'), disabled: !!d.disabled, 'aria-pressed': val === i, 'aria-label': dayName(d), onClick: function () { s[1](i); p.onChange && p.onChange(i); } },
        h('span', { 'aria-hidden': 'true', style: { font: '400 12px/16px var(--font-sans)' } }, d.weekday), ' ',
        h('span', { 'aria-hidden': 'true', style: { fontSize: 17, lineHeight: '20px', fontWeight: 600, fontVariantNumeric: 'tabular-nums' } }, d.date),
        d.dot ? h('span', { 'aria-hidden': 'true', style: { width: 4, height: 4, borderRadius: 2, background: 'currentColor' } }) : null);
    }));
  }

  function TextField(p) {
    var id = useId(p.id, 'em-f-');
    var s = useState(p.value != null ? p.value : p.defaultValue || ''), last = R.useRef(p.value);
    // Typing shows at once; a new value from outside replaces it.
    if (p.value != null && p.value !== last.current) { last.current = p.value; if (p.value !== s[0]) s[1](p.value); }
    function set(v) { s[1](v); p.onChange && p.onChange(v); }
    var search = p.type === 'search', secret = p.type === 'password', shown = useState(false);
    var props = { id: id, className: cx(p.multiline ? 'em-textarea' : 'em-input', search && 'em-input--search', secret && 'em-input--secret'), placeholder: p.placeholder, value: s[0], disabled: p.disabled, maxLength: p.maxLength, autoComplete: p.autoComplete, inputMode: p.inputMode,
      onChange: function (e) { set(e.target.value); }, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': p.error || p.hint ? id + '-h' : undefined };
    var control = p.multiline ? h('textarea', Object.assign(props, { rows: p.rows || 4 })) : h('input', Object.assign(props, { type: secret && shown[0] ? 'text' : p.type || 'text' }));
    if (search) control = h('span', { className: 'em-search' }, h(Icon, { name: 'search', size: 18 }), control,
      s[0] && !p.disabled ? h('button', { type: 'button', className: 'em-search__clear', 'aria-label': 'Clear search', onClick: function () { set(''); var el = document.getElementById(id); if (el) el.focus(); } }, h(Icon, { name: 'close', size: 16 })) : null);
    if (secret) control = h('span', { className: 'em-search' }, control,
      h('button', { type: 'button', className: 'em-secret__show', 'aria-label': (shown[0] ? 'Hide ' : 'Show ') + p.label.toLowerCase(), onClick: function () { shown[1](!shown[0]); } }, shown[0] ? 'Hide' : 'Show'));
    return h('div', { className: 'em-field' },
      h('label', { htmlFor: id, className: p.prominent ? 'display-md' : 'subhead', style: p.prominent ? { textWrap: 'balance' } : MUTED }, p.label),
      control, fieldNote(p, id));
  }

  // The row at the top of every pushed screen. The middle stays centred whatever sits either side.
  function NavBar(p) {
    var mid = p.children || (p.meta ? h('span', { className: 'label', style: MUTED }, p.meta) : p.title ? h('span', { className: 'body-sm', style: MUTED }, p.title) : null);
    return h('div', { className: 'em-nav' },
      h('span', { className: 'em-nav__side' }, p.backHref || p.onBack ? h(IconButton, { icon: 'back', label: p.backLabel || 'Back', href: p.backHref, onClick: p.onBack }) : null),
      h('span', { className: 'em-nav__mid' }, mid),
      h('span', { className: 'em-nav__side em-nav__side--end' },
        p.actionText ? h(Button, { variant: 'ghost', href: p.actionHref, onClick: p.onAction, className: 'em-nav__text' }, p.actionText)
          : p.actionIcon ? h(IconButton, { icon: p.actionIcon, label: p.actionLabel, href: p.actionHref, onClick: p.onAction }) : null));
  }

  function StreakLink(p) {
    return h('a', { className: 'em-streak', href: p.href, 'aria-label': p.days + ' day streak. Open history' }, h(Icon, { name: 'flame', size: 16 }), p.days);
  }

  // A tip, an offer or a problem that sits in the page until it is dealt with.
  function Banner(p) {
    var warn = p.tone === 'warning';
    return h('div', { className: cx('em-card em-banner', warn && 'em-banner--warning'), role: 'note' },
      h('div', { className: 'em-banner__top' },
        warn ? h(Icon, { name: 'alert', size: 22 }) : null,
        h('span', { className: 'em-banner__text' }, h('span', { className: 'em-banner__title' }, p.title), h('span', { className: 'body-sm', style: MUTED }, p.text)),
        p.onDismiss || p.dismissLabel ? h(IconButton, { icon: 'close', plain: true, label: p.dismissLabel || 'Dismiss', onClick: p.onDismiss }) : null),
      p.actionLabel ? h(Button, { variant: 'secondary', fullWidth: true, onClick: p.onAction, href: p.actionHref }, p.actionLabel) : null);
  }

  function EmptyState(p) {
    return h('div', { className: 'em-empty' }, h('p', { className: 'body', style: { margin: 0, color: 'var(--ink-muted)' } }, p.text),
      p.actionLabel ? h(Button, { variant: 'secondary', icon: p.actionIcon || 'plus', href: p.actionHref, onClick: p.onAction }, p.actionLabel) : null);
  }

  // Stacks a screen's or sheet's buttons with one spacing. Pinned sits at the bottom of the screen.
  function ActionBar(p) {
    return h('div', { className: cx('em-actions', p.pinned && 'em-actions--pinned') }, p.note ? h('p', { className: 'body-sm em-actions__note' }, p.note) : null, p.children);
  }

  // A row that opens in place to show the detail under it.
  function DisclosureRow(p) {
    var id = useId(null, 'em-disc-'), s = useState(!!p.defaultOpen), open = p.open != null ? !!p.open : s[0];
    return h('div', { className: 'em-disclosure' },
      h('button', { type: 'button', className: 'em-row', 'aria-expanded': open, 'aria-controls': open ? id : undefined, onClick: function () { s[1](!open); if (p.onToggle) p.onToggle(!open); } },
        h('span', { className: 'em-disclosure__label' }, p.label),
        p.value != null ? h('span', { className: cx('em-disclosure__value', p.muted && 'is-muted') }, p.value) : null,
        h('span', { className: 'em-disclosure__chev' }, h(Icon, { name: 'expand', size: 16 }))),
      open ? h('div', { id: id, className: 'em-disclosure__body' }, p.children) : null);
  }

  // The sun over its reflections, for a milestone or a rank. rise is how far it is up, from 0 to 1.
  function SunMark(p) {
    var d = p.size || 48, bar = Math.max(4, Math.round(d / 16)), rise = p.rise == null ? 1 : Math.max(0, Math.min(1, p.rise));
    return h('div', { className: 'em-sunmark', 'aria-hidden': 'true', style: { width: Math.round(d * 1.17) } },
      h('div', { className: 'em-sunmark__sky', style: { height: d } }, h('span', { className: cx('em-sunmark__disc', p.animate && 'is-rising'), style: { width: d, height: d, marginLeft: -d / 2, top: Math.round((1 - rise) * d) } })),
      [1.17, 0.83, 0.5].map(function (w) { return h('span', { key: w, className: 'em-sunmark__bar', style: { width: Math.round(d * w), height: bar, marginTop: bar } }); }));
  }

  function NotificationPreview(p) {
    return h('div', { className: 'em-notif', role: 'img', 'aria-label': 'Example reminder at ' + p.time + ': ' + p.text },
      h('span', { className: 'em-notif__icon' }, h('i'), h('b'), h('b'), h('b')),
      h('span', { className: 'em-notif__body' }, h('span', { className: 'em-notif__head' }, h('span', null, 'Halfsun'), h('span', { className: 'body-sm', style: MUTED }, p.time)), h('span', null, p.text)));
  }

  var TABS = [['today', 'Today'], ['stats', 'Stats'], ['journal', 'Log'], ['you', 'You']];
  function TabBar(p) {
    var links = p.links || {};
    return h('div', { className: 'em-tabbar-wrap', style: p.style }, h('nav', { className: 'em-tabbar', 'aria-label': 'Main' }, TABS.map(function (t) {
      var on = p.active === t[0];
      return h('a', { key: t[0], className: 'em-tab', href: links[t[0]] || '#', 'aria-current': on ? 'page' : undefined },
        h(Icon, { name: t[0], filled: on }), h('span', { className: 'em-tab__name' }, t[1]));
    })));
  }

  function Toast(p) {
    var toast = h('div', { className: 'em-toast', role: 'status' },
      h('span', { style: { display: 'flex', alignItems: 'center', gap: 12 } }, p.icon && h(Icon, { name: p.icon, size: 18, style: { color: p.tone === 'success' ? 'var(--success)' : 'var(--ink)' } }), p.message),
      p.actionLabel && h('button', { type: 'button', className: 'em-btn em-btn--ghost', style: { minHeight: 44, padding: '0 8px', flexShrink: 0, whiteSpace: 'nowrap', fontWeight: 600 }, onClick: p.onAction }, p.actionLabel));
    return p.pin ? h('div', { className: 'em-toast-pin em-toast-pin--' + p.pin }, toast) : toast;
  }

  // Opened by a tap or a key, a sheet takes focus, keeps Tab inside it, closes on Escape and hands focus back.
  // One that is already open when the screen loads leaves focus alone.
  function useDialog(p) {
    var ref = R.useRef(null), close = R.useRef(null); close.current = p.onClose || (p.closeHref && function () { ref.current.querySelector('.em-icon-btn').click(); });
    window.React.useEffect(function () {
      var el = ref.current, from = document.activeElement;
      function stops() { return Array.prototype.filter.call(el.querySelectorAll('a[href],button,input,select,textarea'), function (n) { return !n.disabled && n.tabIndex >= 0; }); }
      function key(e) {
        if (e.key === 'Escape' && close.current) { e.stopPropagation(); close.current(); }
        if (e.key !== 'Tab') return;
        var s = stops(), at = document.activeElement; if (!s.length) return;
        if (e.shiftKey && (at === s[0] || at === el)) { e.preventDefault(); s[s.length - 1].focus(); }
        else if (!e.shiftKey && at === s[s.length - 1]) { e.preventDefault(); s[0].focus(); }
      }
      el.addEventListener('keydown', key);
      var moved = from && from !== document.body;
      if (moved) el.focus({ preventScroll: true });
      return function () { el.removeEventListener('keydown', key); if (moved && from.isConnected) from.focus({ preventScroll: true }); };
    }, []);
    return ref;
  }

  function Sheet(p) {
    var ref = useDialog(p);
    var sheet = h('div', { ref: ref, tabIndex: -1, className: 'em-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': p.titleId || 'em-sheet-t', style: p.style },
      h('div', { className: 'em-sheet__grab', 'aria-hidden': 'true' }),
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 } },
        h('h2', { id: p.titleId || 'em-sheet-t', className: 'title' }, p.title),
        p.closeHref || p.onClose ? h(IconButton, { icon: 'close', label: 'Close', href: p.closeHref, onClick: p.onClose }) : null),
      p.children);
    // overlay adds the scrim and pins the sheet to the bottom of the screen.
    return p.overlay ? h('div', { className: 'em-overlay' }, h('div', { className: 'em-scrim', onClick: p.onClose || (p.closeHref && function () { ref.current.querySelector('.em-icon-btn').click(); }) }), sheet) : sheet;
  }

  function Logo(p) {
    var size = p.size || 32;
    var ink = p.tone === 'ink' ? '#0B0F14' : 'var(--ink)';
    var r = size * 0.4, cxp = size / 2, top = (size - r * 2.04) / 2, hz = top + r * 1.2;
    var mark = h('svg', { width: size, height: size, viewBox: '0 0 ' + size + ' ' + size, 'aria-hidden': 'true' },
      h('defs', null, h('clipPath', { id: 'em-logo-c' + size }, h('rect', { x: cxp - r, y: top, width: 2 * r, height: hz - top - r * 0.08 }))),
      h('circle', { cx: cxp, cy: top + r, r: r, fill: 'var(--accent)', clipPath: 'url(#em-logo-c' + size + ')' }),
      h('rect', { x: cxp - r * 0.78, y: hz + r * 0.04, width: r * 1.56, height: r * 0.16, rx: r * 0.08, fill: 'var(--accent)' }),
      h('rect', { x: cxp - r * 0.5, y: hz + r * 0.36, width: r * 1.0, height: r * 0.16, rx: r * 0.08, fill: 'var(--accent)' }),
      h('rect', { x: cxp - r * 0.22, y: hz + r * 0.68, width: r * 0.44, height: r * 0.16, rx: r * 0.08, fill: 'var(--accent)' }));
    return h('span', { role: 'img', 'aria-label': 'Halfsun', style: { display: 'inline-flex', alignItems: 'center', gap: size * 0.3 } }, mark,
      p.markOnly ? null : h('span', { 'aria-hidden': 'true', style: { fontFamily: 'var(--font-display)', fontStretch: '125%', fontWeight: 850, fontSize: size * 0.62, letterSpacing: '0.01em', color: ink } }, 'HALFSUN'));
  }

  function SunProgress(p) {
    var total = p.total || 1, done = Math.max(0, Math.min(total, p.done || 0));
    var rise = Math.round(12 + (done / total) * 88);
    return h('div', { className: 'em-sun' },
      h('div', { className: 'em-sun__sky' },
        h('span', { className: 'em-sun__disc', role: 'progressbar', 'aria-label': p.label || 'Quests done today', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': done, 'aria-valuetext': done + ' of ' + total, style: { transform: 'translateY(-' + rise + 'px)' } }),
        h('h1', { className: 'display-xl', style: { position: 'relative' } }, p.title),
        h('span', { className: 'body', style: { position: 'relative', color: 'var(--ink-muted)' } }, done + ' of ' + total + ' done', p.xp ? ' · ' : null, p.xp ? h('span', { style: { color: 'var(--ink)', fontWeight: 600 } }, '+' + p.xp + ' XP') : null)),
      h('div', { className: 'em-sun__water' },
        p.href ? h('a', { className: 'em-sun__link', href: p.href }, p.note, h(Icon, { name: 'chevron', size: 16 })) : h('span', { className: 'em-sun__link' }, p.note),
        h('span', { className: 'em-sun__glints', 'aria-hidden': 'true' }, [72, 44, 20].map(function (w) { return h('span', { key: w, style: { width: w } }); }))));
  }

  window.Ember = { SunProgress: SunProgress, Button: Button, IconButton: IconButton, Icon: Icon, Chip: Chip, SegmentedControl: SegmentedControl, ProgressBar: ProgressBar, SegmentedProgress: SegmentedProgress, LevelBadge: LevelBadge, Card: Card, StatTile: StatTile, ListGroup: ListGroup, ListRow: ListRow, Switch: Switch, QuestRow: QuestRow, AttributeRow: AttributeRow, MoodPicker: MoodPicker, DayStrip: DayStrip, TextField: TextField, TabBar: TabBar, Toast: Toast, Sheet: Sheet, SectionLabel: SectionLabel, Logo: Logo, AppleButton: AppleButton, GoogleButton: GoogleButton, SignInOptions: SignInOptions, DayMarks: DayMarks, Tabs: Tabs, Select: Select, SelectRow: SelectRow, TimeRow: TimeRow, ProgressRow: ProgressRow, NavBar: NavBar, ActionBar: ActionBar, Banner: Banner, EmptyState: EmptyState, StreakLink: StreakLink, NotificationPreview: NotificationPreview, DisclosureRow: DisclosureRow, SunMark: SunMark, ICON_NAMES: Object.keys(PATHS) };
})();
