(function () {
  if (typeof config === "undefined" || config.loaded.measure) return;
  /*  */
  config.loaded.measure = true;
  config.ruler.input.move = function (e) {
    if (e.cancelable) e.preventDefault();
    /*  */
    const keyboard = e.type === "keydown";
    const drawing = keyboard || e.type === "render" || (config.ruler.active && (e.type === "touchmove" || e.type === "mousemove"));
    /*  */
    if (!drawing) return;
    if (!config.ruler.element.rect || !config.ruler.element.circle) return;
    /*  */
    const point = keyboard || e.type === "render" ? null : config.ruler.input.point(e);
    /*  */
    if (point) {
      config.ruler.current.x = point.x;
      config.ruler.current.y = point.y;
      config.ruler.cursor.x = point.x - window.scrollX;
      config.ruler.cursor.y = point.y - window.scrollY;
    }
    /*  */
    if (keyboard) {
      config.ruler.current.x = config.ruler.current.x + e.stepX;
      config.ruler.current.y = config.ruler.current.y + e.stepY;
    }
    /*  */
    const args = {
      "top": 0,
      "left": 0,
      "text": {},
      "width": 0,
      "height": 0,
      "center": {},
      "metrics": {},
      "inrange": {},
      "placement": ''
    };
    /*  */
    const unit = config.ruler.units.pick(config.options.rulerunit);
    const labelSize = parseFloat(config.ruler.rulers.pick(config.options.rulerlabelsize, ["10px", "11px", "12px", "13px", "14px", "15px", "16px", "18px", "20px"], config.ruler.rulers.default().size)) || 14;
    const labelScale = labelSize / 14;
    const labelTrim = Math.round(config.ruler.rulers.default().trim * labelScale);
    /*  */
    args.text.scale = labelScale;
    args.text.height = Math.round(32 * labelScale);
    args.text.spacing = 3;
    args.text.unit = unit;
    args.text.charWidth = 9.4 * labelScale;
    args.text.adjustment = 1;
    args.text.rem = config.options.rem;
    args.text.base = config.ruler.base;
    args.text.leading = args.text.height - labelTrim;
    args.text.width = Math.round((config.options.rem ? (unit === "px" ? 200 : 225) : (unit === "px" ? 110 : 140)) * labelScale);
    document.documentElement.style.setProperty("--ruler-label-width", args.text.width + "px");
    document.documentElement.style.setProperty("--ruler-label-height", args.text.height + "px");
    document.documentElement.style.setProperty("--ruler-label-leading", args.text.leading + "px");
    /*  */
    args.center.condition = {};
    args.center.container = {};
    args.center.placement = {};
    /*  */
    args.text.a = config.ruler.element.labels.a;
    args.text.b = config.ruler.element.labels.b;
    args.text.c = config.ruler.element.labels.c;
    args.text.d = config.ruler.element.labels.d;
    args.text.e = config.ruler.element.labels.e;
    args.text.f = config.ruler.element.labels.f;
    args.text.angle = config.ruler.element.labels.angle;
    /*  */
    for (let id in config.ruler.element.labels) {
      const label = config.ruler.element.labels[id];
      label.removeAttribute("box");
      label.removeAttribute("end");
      label.removeAttribute("auto");
      label.removeAttribute("start");
      label.removeAttribute("center");
      label.style.cssText = '';
    }
    /*  */
    if (config.ruler.element.guides) config.ruler.element.guides.style.display = "none";
    if (config.ruler.element.ticks) config.ruler.element.ticks.style.display = "none";
    /*  */
    config.ruler.element.rect.style.display = "none";
    config.ruler.element.circle.style.display = "none";
    config.ruler.element.rect.removeAttribute("visible");
    config.ruler.element.rect.removeAttribute("position");
    config.ruler.element.rect.removeAttribute("placement");
    config.ruler.element.circle.removeAttribute("visible");
    config.ruler.element.circle.removeAttribute("placement");
    config.ruler.element.rect.style.backgroundImage = "unset";
    config.ruler.element.circle.style.backgroundImage = "unset";
    /*  */
    config.ruler.width = Math.abs(config.ruler.start.x - config.ruler.current.x);
    config.ruler.height = Math.abs(config.ruler.start.y - config.ruler.current.y);
    config.ruler.radius = Math.sqrt(config.ruler.width ** 2 + config.ruler.height ** 2);
    /*  */
    const view = {
      "sx": config.ruler.start.x - window.scrollX,
      "sy": config.ruler.start.y - window.scrollY,
      "ex": config.ruler.current.x - window.scrollX,
      "ey": config.ruler.current.y - window.scrollY
    };
    /*  */
    args.inrange.sx = (view.sx > (args.text.width + args.text.spacing)) && (view.ex > (args.text.width + args.text.spacing));
    args.inrange.sy = (view.sy > (args.text.height * 2 + args.text.spacing)) && (view.ey > (args.text.height * 2 + args.text.spacing));
    args.inrange.ex = (view.sx < (window.innerWidth - (args.text.width + args.text.spacing))) && (view.ex < (window.innerWidth - (args.text.width + args.text.spacing)));
    args.inrange.ey = (view.sy < (window.innerHeight - (args.text.height * 2 + args.text.spacing))) && (view.ey < (window.innerHeight - (args.text.height * 2 + args.text.spacing)));
    /*  */
    args.width = config.ruler.width;
    args.height = config.ruler.height;
    args.top = Math.min(config.ruler.start.y, config.ruler.current.y) - window.scrollY;
    args.left = Math.min(config.ruler.start.x, config.ruler.current.x) - window.scrollX;
    args.placement = config.ruler.tools.placement();
    /*  */
    config.ruler.origin.x = args.left;
    config.ruler.origin.y = args.top;
    /*  */
    args.center.container.x = (view.sx + view.ex) / 2;
    args.center.container.y = (view.sy + view.ey) / 2;
    args.center.condition.w = args.width > (args.text.width * 2 + 2 * args.text.adjustment);
    args.center.condition.h = args.height > (args.text.height * 3 + 4 * args.text.adjustment);
    args.center.placement.x = args.center.condition.w && args.center.condition.h ? args.center.container.x - args.text.width - args.text.spacing : (args.center.container.x + (window.innerWidth / 2 - args.text.width - args.text.spacing)) / 2;
    args.center.placement.y = args.center.condition.w && args.center.condition.h ? args.center.container.y - (args.text.height * 3) / 2 - args.text.spacing : (args.center.container.y + (window.innerHeight / 2 - (args.text.height * 3) / 2 - args.text.spacing)) / 2;
    /*  */
    config.render.helpers.metrics(args);
    /*  */
    config.ruler.element.circle.style.borderWidth = "1px";
    config.ruler.element.circle.setAttribute("placement", args.placement);
    config.ruler.element.circle.style.width = (2 * config.ruler.radius) + "px";
    config.ruler.element.circle.style.height = (2 * config.ruler.radius) + "px";
    config.ruler.element.circle.style.top = (config.ruler.start.y - config.ruler.radius - window.scrollY) + "px";
    config.ruler.element.circle.style.left = (config.ruler.start.x - config.ruler.radius - window.scrollX) + "px";
    /*  */
    config.ruler.element.rect.style.borderWidth = "1px";
    config.ruler.element.rect.style.top = args.top + "px";
    config.ruler.element.rect.style.left = args.left + "px";
    config.ruler.element.rect.style.width = args.width + "px";
    config.ruler.element.rect.style.height = args.height + "px";
    config.ruler.element.rect.setAttribute("placement", args.placement);
    /*  */
    config.render[args.placement](args);
    /*  */
    config.ruler.info.set(config.ruler.units.pair(args.width, args.height, unit) + " · Esc exit");
  };
})();
