/* @ds-bundle: {"format":4,"namespace":"Riviera","components":[{"name":"Hero"},{"name":"SiteNav"},{"name":"SectionHead"},{"name":"Card"},{"name":"PostCard"},{"name":"TastingCard"},{"name":"Button"},{"name":"Link"},{"name":"Chip"},{"name":"Segmented"},{"name":"Switch"},{"name":"Slider"},{"name":"Meter"},{"name":"Score"}]} */
(function () {
  var React = window.React, h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function rest(p, keys) { var r = {}; for (var k in p) { if (keys.indexOf(k) < 0) r[k] = p[k]; } return r; }
  var n = 0; function uid(p) { var s = React.useState(function () { n += 1; return p + n; }); return s[0]; }

  function Button(p) {
    var v = p.variant || 'primary';
    return h('button', Object.assign({ type: 'button' }, rest(p, ['variant', 'block', 'className']),
      { className: cx('rv-btn', 'rv-btn--' + v, p.block && 'rv-btn--block', p.className) }));
  }

  function Link(p) {
    return h('a', Object.assign({}, rest(p, ['arrow', 'className', 'children']), { className: cx('rv-link', p.className) }),
      p.children, p.arrow === false ? null : ' →');
  }

  function Chip(p) {
    return h('span', { className: cx('rv-chip', p.active && 'rv-chip--active', p.className) }, p.children);
  }

  function SectionHead(p) {
    return h('div', { className: 'rv-section-head' },
      p.number != null ? h('span', { className: 'rv-eyebrow rv-section-head__num' }, p.number) : null,
      h('span', { className: 'rv-eyebrow' }, p.title),
      h('div', { className: 'rv-section-head__rule', 'aria-hidden': 'true' }));
  }

  function Card(p) {
    var T = p.titleAs || 'h3';
    return h('article', Object.assign({}, rest(p, ['eyebrow', 'meta', 'title', 'titleAs', 'footer', 'className', 'children']),
      { className: cx('rv-card', p.className) }),
      (p.eyebrow || p.meta) ? h('div', { className: 'rv-card__meta rv-eyebrow' }, h('span', null, p.eyebrow), h('span', null, p.meta)) : null,
      p.title ? h(T, { className: 'rv-card__title' }, p.title) : null,
      p.children,
      p.footer ? h('div', { className: 'rv-card__foot' }, p.footer) : null);
  }

  function PostCard(p) {
    var tags = p.tags || [];
    return h(Card, { eyebrow: p.section || 'Blog', meta: p.date, title: p.title, titleAs: p.titleAs,
      footer: h(Link, { href: p.href || '#' }, p.cta || 'Read the post') },
      p.excerpt ? h('p', { className: 'rv-card__body' }, p.excerpt) : null,
      tags.length ? h('div', { className: 'rv-chips' }, tags.map(function (t, i) {
        return h(Chip, { key: t, active: p.activeTag ? t === p.activeTag : i === 0 }, t);
      })) : null);
  }

  function Meter(p) {
    return h('div', { className: 'rv-meter', role: 'list' }, (p.items || []).map(function (it) {
      return h('div', { key: it.label, className: 'rv-meter__row', role: 'listitem' },
        h('span', null, it.label),
        h('div', { className: 'rv-meter__track', role: 'meter', 'aria-label': it.label, 'aria-valuenow': it.value, 'aria-valuemin': 0, 'aria-valuemax': 100 },
          h('div', { className: 'rv-meter__fill', style: { width: Math.max(0, Math.min(100, it.value)) + '%' } })));
    }));
  }

  function Score(p) {
    return h('div', { className: 'rv-score' }, h('span', { className: 'rv-score__value' }, p.value),
      p.caption ? h('span', { className: 'rv-score__caption' }, p.caption) : null);
  }

  function TastingCard(p) {
    return h(Card, { eyebrow: p.section || 'Tasting Room', meta: p.number, title: p.name, titleAs: p.titleAs,
      footer: p.score != null ? h(Score, { value: p.score, caption: p.caption }) : null },
      p.notes ? h('p', { className: 'rv-card__body' }, p.notes) : null,
      p.profile ? h(Meter, { items: p.profile }) : null);
  }

  function Segmented(p) {
    var opts = p.options || [];
    var s = React.useState(p.defaultValue != null ? p.defaultValue : opts[0]);
    var val = p.value != null ? p.value : s[0];
    return h('div', { className: 'rv-seg', role: 'group', 'aria-label': p.label }, opts.map(function (o) {
      return h('button', { key: o, type: 'button', 'aria-pressed': o === val ? 'true' : 'false',
        onClick: function () { s[1](o); if (p.onChange) p.onChange(o); } }, o);
    }));
  }

  function Switch(p) {
    var id = uid('rv-sw-');
    var s = React.useState(!!p.defaultOn);
    var on = p.on != null ? p.on : s[0];
    return h('div', { className: 'rv-switch-row' }, h('span', { id: id }, p.label),
      h('button', { type: 'button', className: 'rv-switch', 'aria-pressed': on ? 'true' : 'false', 'aria-labelledby': id,
        onClick: function () { s[1](!on); if (p.onChange) p.onChange(!on); } },
        h('span', { className: 'rv-switch__track' }, h('span', { className: 'rv-switch__knob' }))));
  }

  function Slider(p) {
    var id = uid('rv-rg-');
    var s = React.useState(p.defaultValue != null ? p.defaultValue : 50);
    var v = p.value != null ? p.value : s[0];
    return h('div', { className: 'rv-field' },
      h('label', { htmlFor: id, className: 'rv-field__label' }, h('span', null, p.label),
        h('span', { className: 'rv-field__value' }, p.format ? p.format(v) : v + (p.unit || ''))),
      h('input', { id: id, type: 'range', className: 'rv-range', min: p.min != null ? p.min : 0, max: p.max != null ? p.max : 100, value: v,
        onChange: function (e) { var x = Number(e.target.value); s[1](x); if (p.onChange) p.onChange(x); } }));
  }

  function Hero(p) {
    return h('section', { className: cx('rv-hero', p.align === 'right' && 'rv-hero--right', p.className) },
      p.art ? h('div', { className: 'rv-hero__art', 'aria-hidden': p.artLabel ? null : 'true' }, p.art) : null,
      h('div', { className: 'rv-hero__text' },
        p.eyebrow ? h('span', { className: 'rv-eyebrow rv-hero__eyebrow' }, p.eyebrow) : null,
        h(p.titleAs || 'h1', { className: 'rv-hero__title' }, p.title),
        p.subtitle ? h('span', { className: 'rv-hero__sub' }, p.subtitle) : null));
  }

  function SiteNav(p) {
    var links = p.links || [];
    return h('nav', { className: 'rv-nav', 'aria-label': p.label || 'Site' },
      h('a', { className: 'rv-nav__mono', href: p.homeHref || '/' }, p.monogram || 'DT'),
      h('div', { className: 'rv-nav__links' }, links.map(function (l) {
        return h('a', { key: l.label, className: 'rv-eyebrow', href: l.href, 'aria-current': l.current ? 'page' : null }, l.label);
      })));
  }

  var api = { Hero: Hero, SiteNav: SiteNav, SectionHead: SectionHead, Card: Card, PostCard: PostCard, TastingCard: TastingCard,
    Button: Button, Link: Link, Chip: Chip, Segmented: Segmented, Switch: Switch, Slider: Slider, Meter: Meter, Score: Score };
  window.Riviera = Object.assign(window.Riviera || {}, api);
})();
