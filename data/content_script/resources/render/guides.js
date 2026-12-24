(function () {
  if (typeof config === "undefined" || !config.render || config.render.guides) return;
  /*  */
  config.render.guides = function (e) {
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
    const clamp = function (value, min, max) {
      return Math.max(min, Math.min(max, value));
    };
    /*  */
    const guides = config.ruler.element.guides;
    if (guides) {
      guides.style.display = "block";
      config.ruler.element.guideLeft.style.left = left + "px";
      config.ruler.element.guideRight.style.left = (left + width) + "px";
      config.ruler.element.guideTop.style.top = top + "px";
      config.ruler.element.guideBottom.style.top = (top + height) + "px";
    }
    /*  */
    const units = config.ruler.units;
    text.a.textContent = "(x) " + units.label(left, text.unit);
    text.e.textContent = "(x) " + units.label(left + width, text.unit);
    text.b.textContent = "(y) " + units.label(top, text.unit);
    text.f.textContent = "(y) " + units.label(top + height, text.unit);
    text.c.textContent = units.pair(width, height, text.unit);
    /*  */
    const bottomY = vh - text.height - pad;
    const rightX = (vw - text.width - pad) - left;
    /*  */
    let leftX = clamp(left + 6, pad, vw - text.width - pad);
    let endX = clamp(left + width + 6, pad, vw - text.width - pad);
    let endRow = bottomY;
    if (endX < leftX + text.width + 2) {
      endX = leftX;
      endRow = Math.max(pad, bottomY - text.height - 2);
    }
    /*  */
    let topY = clamp(top + 6, pad, vh - text.height - pad);
    let endY = clamp(top + height + 6, pad, vh - text.height - pad);
    if (endY < topY + text.height + 2) {
      topY = Math.max(pad, Math.min(topY, vh - 2 * text.height - 2 - pad));
      endY = topY + text.height + 2;
    }
    /*  */
    text.a.style.left = (leftX - left) + "px";
    text.a.style.top = (bottomY - top) + "px";
    /*  */
    text.e.style.left = (endX - left) + "px";
    text.e.style.top = (endRow - top) + "px";
    /*  */
    text.b.style.left = rightX + "px";
    text.b.style.top = (topY - top) + "px";
    /*  */
    text.f.style.left = rightX + "px";
    text.f.style.top = (endY - top) + "px";
    /*  */
    const visible = width > 2.2 * text.width && height > 1.8 * text.height;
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
      text.c.style.top = (height / 2 - text.height / 2 - 1) + "px";
      config.ruler.element.rect.appendChild(text.c);
    }
  };
})();
