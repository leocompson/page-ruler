(function () {
  if (typeof config === "undefined" || !config.render || config.render.spotlight) return;
  /*  */
  config.render.spotlight = function (e) {
    const top = e.top;
    const left = e.left;
    const text = e.text;
    const width = e.width;
    const height = e.height;
    const center = e.center;
    const inrange = e.inrange;
    const metrics = e.metrics;
    const placement = e.placement;
    /*  */
    const pad = 8;
    const base = text.base ? text.base : 16;
    const vw = window.innerWidth;
    /*  */
    const units = config.ruler.units;
    const corner = units.corner(left, top, text.unit);
    const size = units.pair(width, height, text.unit);
    const rem = units.rempair(width, height, base);
    /*  */
    text.a.textContent = corner;
    text.c.textContent = size;
    text.d.textContent = rem;
    text.a.setAttribute("auto", '');
    text.c.setAttribute("auto", '');
    text.d.setAttribute("auto", '');
    /*  */
    const pillWidth = Math.min(config.render.helpers.cap(text, 320), Math.max(text.width, config.render.helpers.char(text, size.length) + 10, config.render.helpers.char(text, rem.length) + 10));
    const pillHeight = text.rem ? 2 * text.height + 2 : text.height;
    const visible = width > (pillWidth + 2 * pad) && height > (pillHeight + 2 * pad);
    /*  */
    const cornerWidth = Math.min(config.render.helpers.cap(text, 220), config.render.helpers.char(text, corner.length) + 10);
    const cornerX = Math.max(pad, Math.min(left, vw - cornerWidth - pad)) - left;
    const above = top - text.height - text.spacing;
    const cornerY = (above >= pad ? above : Math.max(pad, top + pad)) - top;
    /*  */
    text.a.style.left = cornerX + "px";
    text.a.style.top = cornerY + "px";
    /*  */
    config.ruler.element.rect.textContent = '';
    config.ruler.element.section.textContent = '';
    config.ruler.element.rect.style.display = "block";
    /*  */
    if (visible) {
      text.c.setAttribute("center", '');
      /*  */
      text.c.style.left = "50%";
      text.d.style.left = "50%";
      /*  */
      if (text.rem) {
        config.render.helpers.fit(text, [text.c, text.d]);
        text.c.style.top = (height / 2 - text.height - 1) + "px";
        text.d.style.top = (height / 2 + 1) + "px";
        text.d.setAttribute("center", '');
      } else {
        text.c.style.top = (height / 2 - text.height / 2 - 1) + "px";
      }
      /*  */
      config.ruler.element.rect.appendChild(text.a);
      config.ruler.element.rect.appendChild(text.c);
      if (text.rem) config.ruler.element.rect.appendChild(text.d);
    } else {
      const labels = text.rem ? [text.a, text.c, text.d] : [text.a, text.c];
      const slots = [[text.a, 0, 0], [text.c, 0, 1]];
      if (text.rem) slots.push([text.d, 0, 2]);
      const fit = config.render.helpers.fit(text, labels);
      /*  */
      config.render.helpers.stack(text, center.placement.x, center.placement.y, slots);
      config.ruler.element.section.appendChild(text.a);
      config.ruler.element.section.appendChild(text.c);
      if (text.rem) config.ruler.element.section.appendChild(text.d);
      /*  */
      config.render.helpers.section(text, config.ruler.element.section, text.a, 1, text.rem ? 3 : 2);
      config.ruler.element.section.style.width = (fit + 2 * text.adjustment + 1) + "px";
      config.ruler.element.rect.setAttribute("visible", false);
      config.ruler.element.rect.appendChild(config.ruler.element.section);
    }
  };
})();
