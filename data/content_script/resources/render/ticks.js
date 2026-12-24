(function () {
  if (typeof config === "undefined" || !config.render || config.render.ticks) return;
  /*  */
  config.render.ticks = function (e) {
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
    const strip = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    /*  */
    const clamp = function (value, min, max) {
      return Math.max(min, Math.min(max, value));
    };
    /*  */
    const bands = config.ruler.element.ticks;
    if (bands) {
      bands.style.display = "block";
      config.ruler.element.tickX.style.left = left + "px";
      config.ruler.element.tickX.style.width = width + "px";
      config.ruler.element.tickY.style.top = top + "px";
      config.ruler.element.tickY.style.height = height + "px";
    }
    /*  */
    const units = config.ruler.units;
    text.a.textContent = "x " + units.bare(left, text.unit);
    text.e.textContent = "x " + units.bare(left + width, text.unit);
    text.b.textContent = "y " + units.bare(top, text.unit);
    text.f.textContent = "y " + units.bare(top + height, text.unit);
    text.c.textContent = units.pair(width, height, text.unit);
    /*  */
    text.a.setAttribute("auto", '');
    text.e.setAttribute("auto", '');
    text.b.setAttribute("auto", '');
    text.f.setAttribute("auto", '');
    /*  */
    const labelWidth = text.width;
    const labelHeight = text.height;
    const gutters = document.documentElement.hasAttribute("rulermode-rulers");
    const gauge = gutters ? config.ruler.rulers.size() : 0;
    const edge = gauge + strip + 4;
    const minX = Math.max(pad, edge);
    const minY = Math.max(pad + labelHeight + 2, edge);
    /*  */
    const startX = clamp(left + 4, minX, vw - labelWidth - pad);
    let endX = clamp(left + width + 4, minX, vw - labelWidth - pad);
    const startY = clamp(top + 4, minY, vh - labelHeight - pad);
    const endLY = clamp(top + height + 4, minY, vh - labelHeight - pad);
    /*  */
    const widthOf = function (label) {
      return Math.min(config.render.helpers.cap(text, 220), Math.max(60, config.render.helpers.char(text, label.textContent.length) + 12));
    };
    /*  */
    const banner = config.ruler.element.info ? config.ruler.element.info.getBoundingClientRect() : null;
    const clear = function (x, y, w) {
      if (!banner || !banner.width) return y;
      const hit = x < banner.right + 4 && x + w > banner.left - 4 && y < banner.bottom + 4 && y + labelHeight > banner.top - 4;
      return hit ? banner.bottom + 4 : y;
    };
    /*  */
    const hit = function (x, y, w, ox, oy, ow) {
      return x < ox + ow + 2 && x + w + 2 > ox && Math.abs(y - oy) < labelHeight + 2;
    };
    /*  */
    const wa = widthOf(text.a);
    const wb = widthOf(text.b);
    const we = widthOf(text.e);
    const wf = widthOf(text.f);
    const aY = clear(startX, edge, wa);
    let eX = endX;
    let eY = clear(endX, edge, we);
    if (endX < startX + labelWidth + 2) {
      eX = startX;
      eY = aY + labelHeight + 2;
    }
    /*  */
    let bL = edge;
    let bY = clear(edge, startY, wb);
    while (hit(bL, bY, wb, startX, aY, wa) || hit(bL, bY, wb, eX, eY, we)) bY = bY + labelHeight + 2;
    /*  */
    let fL = edge;
    let fY = clear(edge, endLY, wf);
    if (endLY < startY + labelHeight + 2) {
      fL = edge + wb + 2;
      fY = bY;
    }
    while (hit(fL, fY, wf, startX, aY, wa) || hit(fL, fY, wf, eX, eY, we) || hit(fL, fY, wf, bL, bY, wb)) fY = fY + labelHeight + 2;
    /*  */
    text.a.style.left = (startX - left) + "px";
    text.a.style.top = (aY - top) + "px";
    /*  */
    text.e.style.left = (eX - left) + "px";
    text.e.style.top = (eY - top) + "px";
    /*  */
    text.b.style.left = (bL - left) + "px";
    text.b.style.top = (bY - top) + "px";
    /*  */
    text.f.style.left = (fL - left) + "px";
    text.f.style.top = (fY - top) + "px";
    /*  */
    const visible = width > 2.2 * labelWidth && height > 1.8 * labelHeight;
    /*  */
    config.ruler.element.rect.textContent = '';
    config.ruler.element.section.textContent = '';
    config.ruler.element.rect.style.display = "block";
    /*  */
    config.ruler.element.rect.appendChild(text.a);
    config.ruler.element.rect.appendChild(text.b);
    config.ruler.element.rect.appendChild(text.e);
    config.ruler.element.rect.appendChild(text.f);
    /*  */
    if (visible) {
      text.c.setAttribute("center", '');
      text.c.style.left = "50%";
      text.c.style.top = (height / 2 - labelHeight / 2 - 1) + "px";
      config.ruler.element.rect.appendChild(text.c);
    }
  };
})();
