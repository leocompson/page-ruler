(function () {
  if (typeof config === "undefined" || !config.render || config.render.circular) return;
  /*  */
  config.render.circular = function (e) {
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
    const svg = {};
    const cond_1 = width > 3 * text.width;
    const circle = {"top": {}, "bottom": {}};
    const cond_2 = height > 1.5 * text.height;
    const cond_3 = config.ruler.radius > text.width;
    const cond_4 = config.ruler.radius > text.height;
    const cond_5 = config.ruler.radius > Math.sqrt(text.width ** 2 +  text.height ** 2);
    const visible = cond_5 && (cond_1 || cond_2) && (cond_3 || cond_4);
    /*  */
    text.a.textContent = "(y) " + show(top);
    text.b.textContent = "(x) " + show(left);
    text.c.textContent = "(r) " + show(config.ruler.radius);
    text.e.textContent = "(x) " + show(left + width);
    text.f.textContent = "(y) " + show(top + height);
    /*  */
    circle.top.left = config.ruler.current.x <= config.ruler.start.x && config.ruler.current.y <= config.ruler.start.y;
    circle.top.right = config.ruler.current.x > config.ruler.start.x && config.ruler.current.y <= config.ruler.start.y;
    circle.bottom.left = config.ruler.current.x <= config.ruler.start.x && config.ruler.current.y > config.ruler.start.y;
    circle.bottom.right = config.ruler.current.x > config.ruler.start.x && config.ruler.current.y > config.ruler.start.y;
    /*  */
    svg.x1 = circle.top.right ? 0 : (circle.bottom.right ? 0 : (circle.bottom.left ? width : (circle.top.left ? 0 : 0)));
    svg.y1 = circle.top.right ? height : (circle.bottom.right ? 0 : (circle.bottom.left ? 0 : (circle.top.left ? 0 : 0)));
    svg.x2 = circle.top.right ? width : (circle.bottom.right ? width : (circle.bottom.left ? 0 : (circle.top.left ? width : 0)));
    svg.y2 = circle.top.right ? 0 : (circle.bottom.right ? height : (circle.bottom.left ? height : (circle.top.left ? height : 0)));
    /*  */
    svg.element = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${Math.abs(svg.x2 - svg.x1)}" height="${Math.abs(svg.y2 - svg.y1)}">
        <line x1="${svg.x1}" y1="${svg.y1}" x2="${svg.x2}" y2="${svg.y2}" stroke="${config.ruler.stroke.color}" stroke-width="2"/>
      </svg>
    `;
    /*  */
    if (circle.top.right) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {
        text.a.style.left = (svg.x2 - text.width) + "px";
        text.a.style.top = (svg.y2 - 1 * text.height) + "px";
        /*  */
        text.b.style.left = (svg.x1 - text.width) + "px";
        text.b.style.top = (svg.y1) + "px";
        /*  */
        text.c.style.left = visible ? metrics.w : (svg.x1) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y1 + text.height) + "px";
        /*  */
        text.e.style.left = (svg.x2 - text.width) + "px";
        text.e.style.top = (svg.y2 - 2 * text.height) + "px";
        /*  */
        text.f.style.left = (svg.x1 - text.width) + "px";
        text.f.style.top = (svg.y1 + text.height) + "px";
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.e, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.b, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.e);
      }
    }
    /*  */
    if (circle.bottom.right) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {
        text.a.style.left = (svg.x1 - text.width) + "px";
        text.a.style.top = (svg.y1 - text.height) + "px";
        /*  */
        text.b.style.left = (svg.x1 - text.width) + "px";
        text.b.style.top = (svg.y1 - 2 * text.height) + "px";
        /*  */
        text.c.style.left = visible ? metrics.w : (svg.x1) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y1 - text.height) + "px";
        /*  */
        text.e.style.left = (svg.x2 - text.width) + "px";
        text.e.style.top = (svg.y2) + "px";
        /*  */
        text.f.style.left = (svg.x2 - text.width) + "px";
        text.f.style.top = (svg.y2 + text.height) + "px";
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.b, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.e, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.b);
      }
    }
    /*  */
    if (circle.bottom.left) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {
        text.a.style.left = (svg.x1 - text.width) + "px";
        text.a.style.top = (svg.y1 - text.height) + "px";
        /*  */
        text.b.style.left = (svg.x2) + "px";
        text.b.style.top = (svg.y2) + "px";
        /*  */
        text.c.style.left = visible ? metrics.w : (svg.x1) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y1 - text.height) + "px";
        /*  */
        text.e.style.left = (svg.x1 - text.width) + "px";
        text.e.style.top = (svg.y1 - 2 * text.height) + "px";
        /*  */
        text.f.style.left = (svg.x2) + "px";
        text.f.style.top = (svg.y2 + text.height) + "px";
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.e, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.b, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.e);
      }
    }
    /*  */
    if (circle.top.left) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {
        text.a.style.left = (svg.x1) + "px";
        text.a.style.top = (svg.y1 - text.height) + "px";
        /*  */
        text.b.style.left = (svg.x1) + "px";
        text.b.style.top = (svg.y1 - 2 * text.height) + "px";
        /*  */
        text.c.style.left = visible ? metrics.w : (svg.x2) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y2 + text.height) + "px";
        /*  */
        text.e.style.left = (svg.x2 - text.width) + "px";
        text.e.style.top = (svg.y2) + "px";
        /*  */
        text.f.style.left = (svg.x2 - text.width) + "px";
        text.f.style.top = (svg.y2 + text.height) + "px";
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.b, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.e, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.b);
      }
    }
    /*  */
    config.ruler.element.rect.textContent = '';
    config.ruler.element.section.textContent = '';
    config.ruler.element.rect.style.display = "block";
    config.ruler.element.circle.style.display = "block";
    config.ruler.element.rect.style.backgroundImage = `url('data:image/svg+xml;utf8,${encodeURIComponent(svg.element)}')`;
    /*  */
    if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {
      config.ruler.element.rect.appendChild(text.a);
      config.ruler.element.rect.appendChild(text.b);
      config.ruler.element.rect.appendChild(text.c);
      config.ruler.element.rect.appendChild(text.e);
      config.ruler.element.rect.appendChild(text.f);
    } else {
      config.ruler.element.section.appendChild(text.a);
      config.ruler.element.section.appendChild(text.b);
      config.ruler.element.section.appendChild(text.c);
      config.ruler.element.section.appendChild(text.e);
      config.ruler.element.section.appendChild(text.f);
      /*  */
      config.ruler.element.rect.setAttribute("visible", false);
      config.ruler.element.rect.appendChild(config.ruler.element.section);
    }
  };
})();
