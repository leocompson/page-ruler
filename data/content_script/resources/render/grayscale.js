(function () {
  if (typeof config === "undefined" || !config.render || config.render.grayscale) return;
  /*  */
  config.render.grayscale = function (e) {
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
    const cond_1 = width * height > 2 * text.width * text.height;
    const cond_2 = width > (2 * text.width) && (height > (text.height + 2 * text.adjustment));
    const cond_3 = height > (2 * text.height) && (width > (text.width + 2 * text.adjustment));
    const visible = cond_1 && (cond_2 || cond_3);
    /*  */
    text.a.textContent = "(y) " + show(top);
    text.b.textContent = "(x) " + show(left);
    text.c.textContent = "(w) " + show(width);
    text.d.textContent = "(h) " + show(height);
    text.e.textContent = "(x) " + show(left + width);
    text.f.textContent = "(y) " + show(top + height);
    /*  */
    text.a.style.left = inrange.ex ? (inrange.sy ? (inrange.sx ? 0 : metrics.e) : (inrange.sx ? metrics.g : (visible ? 0 : metrics.a))) : (inrange.sx ? metrics.g : metrics.e);
    text.a.style.top = inrange.ex ? (inrange.sy ? metrics.h : (inrange.sx ? metrics.f : (visible ? (inrange.ey ? metrics.r : metrics.aa) : (inrange.ey ? metrics.u : metrics.s)))) : (inrange.sx ? (inrange.sy ? 0 : metrics.f) : (inrange.sy ? metrics.h : 0));
    /*  */
    text.b.style.left = inrange.sx ? metrics.g : (inrange.sy ? 0 : (inrange.ex ? (visible ? 0 : metrics.c) : 0));
    text.b.style.top = inrange.ex ? (inrange.sx ? 0 : (inrange.sy ? metrics.h : (visible ? (inrange.ey ? metrics.b : metrics.bb) : (inrange.ey ? metrics.u : metrics.s)))) : (inrange.sx ? (inrange.sy ? metrics.j : 0) : (inrange.sy ? metrics.h : 0));
    /*  */
    text.c.style.left = inrange.ex ? (visible ? metrics.w : metrics.c) : metrics.i;
    text.c.style.top = inrange.ex ? (visible ? 0 : (inrange.ey ? metrics.b : metrics.v)) : (inrange.ey ? metrics.q : metrics.p);
    /*  */
    text.d.style.left = inrange.ex ? (visible ? 0 : metrics.a) : metrics.i;
    text.d.style.top = inrange.ex ? (visible ? metrics.y : (inrange.ey ? metrics.b : metrics.v)) : (inrange.ey ? metrics.t : metrics.o);
    /*  */
    text.e.style.left = inrange.ex ? metrics.c : metrics.i;
    text.e.style.top = inrange.ex ? (visible ? metrics.z : (inrange.ey ? metrics.d : metrics.u)) : (inrange.ey ? metrics.d : metrics.n);
    /*  */
    text.f.style.left = inrange.ex ? (visible ? (inrange.ey ? metrics.x : metrics.k) : metrics.a) : metrics.i;
    text.f.style.top = inrange.ex ? (visible ? (inrange.ey ? metrics.d : metrics.z) : (inrange.ey ? metrics.d : metrics.u)) : (inrange.ey ? metrics.l : metrics.m);
    /*  */
    config.ruler.element.rect.textContent = '';
    config.ruler.element.rect.appendChild(text.a);
    config.ruler.element.rect.appendChild(text.b);
    config.ruler.element.rect.appendChild(text.c);
    config.ruler.element.rect.appendChild(text.d);
    config.ruler.element.rect.appendChild(text.e);
    config.ruler.element.rect.appendChild(text.f);
    config.ruler.element.rect.style.display = "block";
  };
})();
