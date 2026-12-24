(function () {
  if (typeof config === "undefined" || !config.render || config.render.linear) return;
  /*  */
  config.render.linear = function (e) {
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
    const line = {};
    const stroke = {};
    const cond_1 = width > 3 * text.width;
    const circle = {"top": {}, "bottom": {}};
    const cond_2 = height > 1.5 * text.height;
    const cond_3 = config.ruler.radius > text.width;
    const cond_4 = config.ruler.radius > text.height;
    const marker = {"element": {"end": {}, "start": {}}};
    const cond_5 = config.ruler.radius > Math.sqrt(text.width ** 2 +  text.height ** 2);
    const visible = cond_5 && (cond_1 || cond_2) && (cond_3 || cond_4);
    /*  */
    svg.element = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    line.element = document.createElementNS("http://www.w3.org/2000/svg", "line");
    marker.element.end = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    marker.element.start = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    /*  */
    text.a.textContent = "(y) " + show(top);
    text.b.textContent = "(x) " + show(left);
    text.c.textContent = "(d) " + show(config.ruler.radius);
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
    stroke.width = 4;
    marker.radius = 4;
    stroke.linecap = "round";
    stroke.color = config.ruler.stroke.color;
    svg.element.style.top = 0;
    svg.element.style.left = 0;
    svg.width = Math.abs(svg.x2 - svg.x1);
    svg.height = Math.abs(svg.y2 - svg.y1);
    svg.element.style.position = "absolute";
    line.element.setAttribute("stroke", stroke.color);
    marker.element.end.setAttribute("r", marker.radius);
    marker.element.start.setAttribute("r", marker.radius);
    line.element.setAttribute("stroke-width", stroke.width);
    line.element.setAttribute("stroke-linecap", stroke.linecap);
    svg.element.setAttribute("width", svg.width < marker.radius * 2 ? marker.radius * 2 : svg.width);
    svg.element.setAttribute("height", svg.height < marker.radius * 2 ? marker.radius * 2 : svg.height);
    /*  */
    if (circle.top.right) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {
        text.a.style.left = (svg.x2 - text.width) + "px";
        text.a.style.top = (svg.y2 - text.height - text.adjustment) + "px";
        /*  */
        text.b.style.left = (svg.x1) + "px";
        text.b.style.top = (svg.y1 - text.adjustment) + "px";
        /*  */
        text.c.style.zIndex = 1;
        text.c.style.left = visible ? metrics.w : (svg.x1 - text.width - text.adjustment) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y1 + text.height) + "px";
        /*  */
        text.e.style.left = (svg.x2 - text.width) + "px";
        text.e.style.top = (svg.y2 - 2 * text.height - 2 * text.adjustment) + "px";
        /*  */
        text.f.style.left = (svg.x1) + "px";
        text.f.style.top = (svg.y1 + text.height) + "px";
        /*  */
        marker.element.end.setAttribute("fill", "#f5c400");
        marker.element.start.setAttribute("fill", "#f5c400");
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.e, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.b, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        marker.element.end.setAttribute("fill", "#00cf1b");
        marker.element.start.setAttribute("fill", "#4da6ff");
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.e);
      }
      /*  */
      text.c.setAttribute("box", '');
      text.e.setAttribute("end", '');
      text.a.setAttribute("end", '');
      text.f.setAttribute("start", '');
      text.b.setAttribute("start", '');
      /*  */
      line.element.setAttribute("x1", svg.x1 + marker.radius);
      line.element.setAttribute("y2", svg.y2 + marker.radius);
      line.element.setAttribute("x2", width < 2 * marker.radius ? marker.radius : svg.x2 - marker.radius);
      line.element.setAttribute("y1", height < 2 * marker.radius ? marker.radius : svg.y1 - marker.radius);
    }
    /*  */
    if (circle.bottom.right) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {
        text.a.style.left = (svg.x1) + "px";
        text.a.style.top = (svg.y1 - text.height - text.adjustment) + "px";
        /*  */
        text.b.style.left = (svg.x1) + "px";
        text.b.style.top = (svg.y1 - 2 * text.height - 2 * text.adjustment) + "px";
        /*  */
        text.c.style.zIndex = 1;
        text.c.style.left = visible ? metrics.w : (svg.x1 - text.width - text.adjustment) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y1 - text.height) + "px";
        /*  */
        text.e.style.left = (svg.x2 - text.width) + "px";
        text.e.style.top = (svg.y2) + "px";
        /*  */
        text.f.style.left = (svg.x2 - text.width) + "px";
        text.f.style.top = (svg.y2 + text.height + text.adjustment) + "px";
        /*  */
        marker.element.end.setAttribute("fill", "#f5c400");
        marker.element.start.setAttribute("fill", "#f5c400");
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.b, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.e, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        marker.element.end.setAttribute("fill", "#00cf1b");
        marker.element.start.setAttribute("fill", "#4da6ff");
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.b);
      }
      /*  */
      text.c.setAttribute("box", '');
      text.e.setAttribute("end", '');
      text.f.setAttribute("end", '');
      text.a.setAttribute("start", '');
      text.b.setAttribute("start", '');
      /*  */
      line.element.setAttribute("x1", svg.x1 + marker.radius);
      line.element.setAttribute("y1", svg.y1 + marker.radius);
      line.element.setAttribute("x2", width < 2 * marker.radius ? marker.radius : svg.x2 - marker.radius);
      line.element.setAttribute("y2", height < 2 * marker.radius ? marker.radius : svg.y2 - marker.radius);
    }
    /*  */
    if (circle.bottom.left) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {                    
        text.a.style.left = (svg.x1 - text.width - text.adjustment) + "px";
        text.a.style.top = (svg.y1 - text.height - text.adjustment) + "px";
        /*  */
        text.b.style.left = (svg.x2) + "px";
        text.b.style.top = (svg.y2 - text.adjustment) + "px";
        /*  */
        text.c.style.zIndex = 1;
        text.c.style.left = visible ? metrics.w : (svg.x1 + text.adjustment) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y1 - text.height) + "px";
        /*  */
        text.e.style.left = (svg.x1 - text.width - text.adjustment) + "px";
        text.e.style.top = (svg.y1 - 2 * text.height - 2 * text.adjustment) + "px";
        /*  */
        text.f.style.left = (svg.x2) + "px";
        text.f.style.top = (svg.y2 + text.height) + "px";
        /*  */
        marker.element.end.setAttribute("fill", "#f5c400");
        marker.element.start.setAttribute("fill", "#f5c400");
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.e, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.b, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        marker.element.end.setAttribute("fill", "#00cf1b");
        marker.element.start.setAttribute("fill", "#4da6ff");
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.e);
      }
      /*  */
      text.c.setAttribute("box", '');
      text.f.setAttribute("end", '');
      text.b.setAttribute("end", '');
      text.e.setAttribute("start", '');
      text.a.setAttribute("start", '');
      /*  */
      line.element.setAttribute("y1", svg.y1 + marker.radius);
      line.element.setAttribute("x2", svg.x2 + marker.radius);
      line.element.setAttribute("x1", width < 2 * marker.radius ? marker.radius : svg.x1 - marker.radius);
      line.element.setAttribute("y2", height < 2 * marker.radius ? marker.radius : svg.y2 - marker.radius);
    }
    /*  */
    if (circle.top.left) {
      if (inrange.sx && inrange.ex && inrange.sy && inrange.ey) {                    
        text.a.style.left = (svg.x1) + "px";
        text.a.style.top = (svg.y1 - text.height - text.adjustment) + "px";
        /*  */
        text.b.style.left = (svg.x1) + "px";
        text.b.style.top = (svg.y1 - 2 * text.height - 2 * text.adjustment) + "px";
        /*  */
        text.c.style.zIndex = 1;
        text.c.style.left = visible ? metrics.w : (svg.x2 + text.adjustment) + "px";
        text.c.style.top = visible ? metrics.y : (svg.y2 + text.height) + "px";
        /*  */
        text.e.style.left = (svg.x2 - text.width - text.adjustment) + "px";
        text.e.style.top = (svg.y2 - text.adjustment) + "px";
        /*  */
        text.f.style.left = (svg.x2 - text.width - text.adjustment) + "px";
        text.f.style.top = (svg.y2 + text.height) + "px";
        /*  */
        marker.element.end.setAttribute("fill", "#f5c400");
        marker.element.start.setAttribute("fill", "#f5c400");
      } else {
        config.render.helpers.stack(text, center.placement.x, center.placement.y, [
          [text.b, 0, 0], [text.a, 1, 0], [text.c, 0, 1], [text.e, 0, 2], [text.f, 1, 2]
        ]);
        /*  */
        marker.element.end.setAttribute("fill", "#00cf1b");
        marker.element.start.setAttribute("fill", "#4da6ff");
        /*  */
        config.render.helpers.section(text, config.ruler.element.section, text.b);
      }
      /*  */
      text.c.setAttribute("box", '');
      text.a.setAttribute("end", '');
      text.b.setAttribute("end", '');
      text.e.setAttribute("start", '');
      text.f.setAttribute("start", '');
      /*  */
      line.element.setAttribute("x2", svg.x1 + marker.radius);
      line.element.setAttribute("y2", svg.y1 + marker.radius);
      line.element.setAttribute("x1", width < 2 * marker.radius ? marker.radius : svg.x2 - marker.radius);
      line.element.setAttribute("y1", height < 2 * marker.radius ? marker.radius : svg.y2 - marker.radius);
    }
    /*  */
    config.ruler.element.rect.textContent = '';
    config.ruler.element.section.textContent = '';
    config.ruler.element.rect.style.display = "block";
    config.ruler.element.rect.style.width = (width < stroke.width ? stroke.width : width) + "px";
    config.ruler.element.rect.style.height = (height < stroke.width ? stroke.width : height) + "px";
    /*  */
    marker.element.end.setAttribute("cx", line.element.getAttribute("x2"));
    marker.element.end.setAttribute("cy", line.element.getAttribute("y2"));
    marker.element.start.setAttribute("cx", width < 2 * marker.radius ? marker.element.end.getAttribute("cx") : line.element.getAttribute("x1"));
    marker.element.start.setAttribute("cy", height < 2 * marker.radius ? marker.element.end.getAttribute("cy") : line.element.getAttribute("y1"));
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
    /*  */
    svg.element.appendChild(line.element);
    svg.element.appendChild(marker.element.end);
    svg.element.appendChild(marker.element.start);
    config.ruler.element.rect.appendChild(svg.element);
  };
})();
