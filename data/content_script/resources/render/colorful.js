(function () {
  if (typeof config === "undefined" || !config.render || config.render.colorful) return;
  /*  */
  config.render.colorful = function (e) {
    const top = e.top;
    const left = e.left;
    const text = e.text;
    const width = e.width;
    const height = e.height;
    const center = e.center;
    const inrange = e.inrange;
    const metrics = e.metrics;
    const placement = e.placement;
    const show = function (n) {return config.render.helpers.value(text, n)};
    /*  */
    const cond_0 = width * height > 2 * text.width * text.height;
    const cond_1 = inrange.sx && inrange.sy && inrange.ex && inrange.ey;
    const cond_2 = width > (2 * text.width) && (height > (text.height + 2 * text.adjustment));
    const cond_3 = height > (2 * text.height) && (width > (text.width + 2 * text.adjustment));
    const visible = cond_0 && cond_1 && (cond_2 || cond_3);
    /*  */
    text.c.setAttribute("box", '');
    text.d.setAttribute("box", '');
    text.e.setAttribute("end", '');
    text.f.setAttribute("end", '');
    text.a.setAttribute("start", '');
    text.b.setAttribute("start", '');
    /*  */
    text.a.textContent = "(y) " + show(top);
    text.b.textContent = "(x) " + show(left);
    text.c.textContent = "(w) " + show(width);
    text.d.textContent = "(h) " + show(height);
    text.e.textContent = "(x) " + show(left + width);
    text.f.textContent = "(y) " + show(top + height);
    /*  */
    text.a.style.left = visible ? 0 : (center.placement.x + text.width + text.spacing) + "px";
    text.a.style.top = visible ? -1 * (text.height + text.spacing) + "px" : (center.placement.y) + "px";
    /*  */
    text.b.style.left = visible ? -1 * (text.width + text.spacing) + "px" : (center.placement.x) + "px";
    text.b.style.top = visible ? 0 : (center.placement.y) + "px";
    /*  */
    text.c.style.left = visible ? (width / 2 - (text.width / 2) - 2 * text.adjustment) + "px" : (center.placement.x) + "px";
    text.c.style.top = visible ? 0 : (center.placement.y + 1 * (text.height + text.spacing)) + "px";
    /*  */
    text.d.style.left = visible ? 0 : (center.placement.x + text.width + text.spacing) + "px";
    text.d.style.top = visible ? (height / 2 - (text.height / 2) - 2 * text.adjustment) + "px" : (center.placement.y + 1 * (text.height + text.spacing)) + "px";
    /*  */
    text.e.style.left = visible ? (width - text.adjustment) + "px" : (center.placement.x) + "px";
    text.e.style.top = visible ? (height - (text.height + text.spacing + text.adjustment)) + "px" : (center.placement.y + 2 * (text.height + text.spacing)) + "px";
    /*  */
    text.f.style.left = visible ? (width - (text.width + text.spacing + text.adjustment)) + "px" : (center.placement.x + text.width + text.spacing) + "px";
    text.f.style.top = visible ? (height - text.adjustment) + "px" : (center.placement.y + 2 * (text.height + text.spacing)) + "px";
    /*  */
    config.ruler.element.rect.textContent = '';
    config.ruler.element.section.textContent = '';
    config.ruler.element.rect.style.display = "block";
    config.ruler.element.rect.setAttribute("visible", visible);
    /*  */
    if (visible) {
      config.ruler.element.rect.appendChild(text.a);
      config.ruler.element.rect.appendChild(text.b);
      config.ruler.element.rect.appendChild(text.c);
      config.ruler.element.rect.appendChild(text.d);
      config.ruler.element.rect.appendChild(text.e);
      config.ruler.element.rect.appendChild(text.f);
    } else {
      config.ruler.element.section.appendChild(text.a);
      config.ruler.element.section.appendChild(text.b);
      config.ruler.element.section.appendChild(text.c);
      config.ruler.element.section.appendChild(text.d);
      config.ruler.element.section.appendChild(text.e);
      config.ruler.element.section.appendChild(text.f);
      /*  */
      config.render.helpers.section(text, config.ruler.element.section, text.b);
      /*  */
      config.ruler.element.rect.appendChild(config.ruler.element.section);
    }
  };
})();
