(function () {
  if (typeof config === "undefined" || !config.render || config.render.insets) return;
  /*  */
  config.render.insets = function (e) {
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
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    /*  */
    const topGap = Math.round(top);
    const bottomGap = Math.round(vh - (top + height));
    const leftGap = Math.round(left);
    const rightGap = Math.round(vw - (left + width));
    /*  */
    const units = config.ruler.units;
    const rows = "top " + units.bare(topGap, text.unit) + " · bottom " + units.bare(bottomGap, text.unit);
    const cols = "left " + units.bare(leftGap, text.unit) + " · right " + units.bare(rightGap, text.unit);
    /*  */
    text.c.textContent = rows;
    text.d.textContent = cols;
    text.c.setAttribute("auto", '');
    text.d.setAttribute("auto", '');
    /*  */
    const pillWidth = Math.min(config.render.helpers.cap(text, 320), Math.max(text.width, config.render.helpers.char(text, rows.length) + 10, config.render.helpers.char(text, cols.length) + 10));
    const pillHeight = 2 * text.height + 2;
    const visible = width > (pillWidth + 2 * pad) && height > (pillHeight + 2 * pad);
    /*  */
    config.ruler.element.rect.textContent = '';
    config.ruler.element.section.textContent = '';
    config.ruler.element.rect.style.display = "block";
    /*  */
    if (visible) {
      const labels = [text.c, text.d];
      text.c.setAttribute("center", '');
      text.d.setAttribute("center", '');
      config.render.helpers.fit(text, labels);
      /*  */
      text.c.style.left = "50%";
      text.d.style.left = "50%";
      text.c.style.top = (height / 2 - text.height - 1) + "px";
      text.d.style.top = (height / 2 + 1) + "px";
      /*  */
      config.ruler.element.rect.appendChild(text.c);
      config.ruler.element.rect.appendChild(text.d);
    } else {
      const labels = [text.c, text.d];
      const slots = [[text.c, 0, 0], [text.d, 0, 1]];
      const fit = config.render.helpers.fit(text, labels);
      /*  */
      config.render.helpers.stack(text, center.placement.x, center.placement.y, slots);
      config.ruler.element.section.appendChild(text.c);
      config.ruler.element.section.appendChild(text.d);
      /*  */
      config.render.helpers.section(text, config.ruler.element.section, text.c, 1, 2);
      config.ruler.element.section.style.width = (fit + 2 * text.adjustment + 1) + "px";
      config.ruler.element.rect.setAttribute("visible", false);
      config.ruler.element.rect.appendChild(config.ruler.element.section);
    }
  };
})();
