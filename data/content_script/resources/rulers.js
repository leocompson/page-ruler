(function () {
  if (typeof config === "undefined" || config.loaded.rulers) return;
  /*  */
  config.loaded.rulers = true;
  /*  */
  config.ruler.rulers = {
    "value": 22,
    "element": {},
    "resize": null,
    "size": function () {
      return config.ruler.rulers.value;
    },
    "pick": function (value, list, fallback) {
      return list.indexOf(value) !== -1 ? value : fallback;
    },
    "default": function () {
      const firefox = /Firefox\//.test(navigator.userAgent);
      return {"size": firefox ? "13px" : "14px", "weight": "400", "trim": firefox ? 4 : 2};
    },
    "measure": function () {
      const value = parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--ruler-size"));
      config.ruler.rulers.value = value || 22;
      return config.ruler.rulers.value;
    },
    "onresize": function () {
      if (config.ruler.rulers.resize) clearTimeout(config.ruler.rulers.resize);
      config.ruler.rulers.resize = setTimeout(function () {
        config.ruler.rulers.resize = null;
        config.ruler.base = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
        config.ruler.rulers.measure();
        config.ruler.rulers.theme();
        config.ruler.rulers.draw();
        config.ruler.tools.theme();
        config.ruler.input.position();
      }, 100);
    },
    "theme": function () {
      const html = document.documentElement;
      const mode = config.ruler.rulers.pick(config.options.rulertheme, ["auto", "light", "dark"], "auto");
      const dark = mode === "dark" || (mode === "auto" && config.ruler.rulers.pagedark());
      const has = html.hasAttribute("rulermode-rulers-dark");
      /*  */
      if (dark && !has) html.setAttribute("rulermode-rulers-dark", '');
      if (!dark && has) html.removeAttribute("rulermode-rulers-dark");
    },
    "style": function () {
      const html = document.documentElement;
      const pick = config.ruler.rulers.pick;
      /*  */
      html.setAttribute("rulermode-ruler-size", pick(config.options.rulersize, ["small", "normal", "large"], "normal"));
      html.setAttribute("rulermode-ruler-lines", pick(config.options.rulerlines, ["soft", "medium", "strong"], "soft"));
      html.setAttribute("rulermode-ruler-opacity", pick(config.options.ruleropacity, ["soft", "normal", "solid"], "normal"));
      html.setAttribute("rulermode-ruler-font", pick(config.options.rulerfont, ["system", "sans", "serif", "mono", "verdana", "tahoma", "trebuchet", "times", "palatino", "courier", "comic"], "system"));
      html.setAttribute("rulermode-ruler-color", pick(config.options.rulercolor, ["yellow", "blue", "green", "red", "pink"], "yellow"));
      html.setAttribute("rulermode-ruler-width", pick(config.options.rulerwidth, ["1px", "2px", "3px", "4px"], "2px"));
      html.setAttribute("rulermode-label-size", pick(config.options.rulerlabelsize, ["10px", "11px", "12px", "13px", "14px", "15px", "16px", "18px", "20px"], config.ruler.rulers.default().size));
      html.setAttribute("rulermode-label-weight", pick(config.options.rulerlabelweight, ["300", "400", "500", "600", "700", "800", "900"], config.ruler.rulers.default().weight));
      html.setAttribute("rulermode-label-color", pick(config.options.rulerlabelcolor, ["default", "black", "darkgray", "gray", "brown", "red", "orange", "gold", "green", "teal", "blue", "indigo", "purple", "pink"], "default"));
    },
    "remove": function () {
      ["top", "left"].forEach(function (id) {
        if (config.ruler.rulers.element[id]) config.ruler.rulers.element[id].remove();
      });
      /*  */
      config.ruler.rulers.element = {};
      if (config.ruler.rulers.resize) clearTimeout(config.ruler.rulers.resize);
      config.ruler.rulers.resize = null;
    },
    "pagedark": function () {
      const read = function (node) {
        if (!node) return null;
        const color = window.getComputedStyle(node).backgroundColor;
        if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") return config.page.is._dark(color);
        return null;
      };
      /*  */
      const body = read(document.body);
      if (body !== null) return body;
      /*  */
      const root = read(document.documentElement);
      if (root !== null) return root;
      /*  */
      return config.page.is._dark(null);
    },
    "build": function () {
      config.ruler.rulers.element.top = document.createElement("div");
      config.ruler.rulers.element.markx = document.createElement("i");
      config.ruler.rulers.element.marky = document.createElement("i");
      config.ruler.rulers.element.left = document.createElement("div");
      /*  */
      config.ruler.rulers.element.markx.className = "rulermode-mark rulermode-mark-x";
      config.ruler.rulers.element.marky.className = "rulermode-mark rulermode-mark-y";
      config.ruler.rulers.element.top.className = "rulermode-ruler rulermode-ruler-top";
      config.ruler.rulers.element.left.className = "rulermode-ruler rulermode-ruler-left";
      /*  */
      config.ruler.rulers.element.top.appendChild(config.ruler.rulers.element.markx);
      config.ruler.rulers.element.left.appendChild(config.ruler.rulers.element.marky);
      /*  */
      document.body.appendChild(config.ruler.rulers.element.top);
      document.body.appendChild(config.ruler.rulers.element.left);
    },
    "apply": function () {
      const html = document.documentElement;
      const mode = html.getAttribute("rulermode") !== null;
      const active = config.options.rulers && mode;
      /*  */
      if (!mode) {
        config.ruler.rulers.value = 22;
        html.removeAttribute("rulermode-rulers");
        html.removeAttribute("rulermode-ruler-font");
        html.removeAttribute("rulermode-ruler-size");
        html.removeAttribute("rulermode-rulers-dark");
        html.removeAttribute("rulermode-ruler-color");
        html.removeAttribute("rulermode-ruler-lines");
        html.removeAttribute("rulermode-ruler-width");
        html.removeAttribute("rulermode-ruler-opacity");
        html.removeAttribute("rulermode-label-size");
        html.removeAttribute("rulermode-label-weight");
        html.removeAttribute("rulermode-label-color");
        return;
      }
      /*  */
      config.ruler.rulers.style();
      if (active) {
        html.setAttribute("rulermode-rulers", '');
        config.ruler.rulers.measure();
        config.ruler.rulers.theme();
        config.ruler.rulers.draw();
      } else {
        config.ruler.rulers.value = 22;
        html.removeAttribute("rulermode-rulers");
        html.removeAttribute("rulermode-rulers-dark");
      }
    },
    "cursor": function (x, y) {
      const markx = config.ruler.rulers.element.markx;
      const marky = config.ruler.rulers.element.marky;
      if (!markx || !marky) return;
      /*  */
      markx.style.left = x + "px";
      marky.style.top = Math.max(0, y - config.ruler.rulers.size()) + "px";
    },
    "draw": function () {
      const top = config.ruler.rulers.element.top;
      const left = config.ruler.rulers.element.left;
      /*  */
      if (!top || !left) return;
      /*  */
      const markx = config.ruler.rulers.element.markx;
      const marky = config.ruler.rulers.element.marky;
      /*  */
      while (top.firstChild) top.removeChild(top.firstChild);
      while (left.firstChild) left.removeChild(left.firstChild);
      /*  */
      const label = function (parent, prop, value, text) {
        const node = document.createElement("span");
        node.textContent = text;
        node.style[prop] = Math.round(value * 100) / 100 + "px";
        parent.appendChild(node);
      };
      /*  */
      const units = config.ruler.units;
      const unit = units.pick(config.options.rulerunit);
      const gauge = units.gauge(unit);
      const size = config.ruler.rulers.size();
      /*  */
      top.style.setProperty("--ruler-minor", gauge.minor + "px");
      top.style.setProperty("--ruler-major", gauge.major + "px");
      left.style.setProperty("--ruler-minor", gauge.minor + "px");
      left.style.setProperty("--ruler-major", gauge.major + "px");
      /*  */
      for (let i = 0, x = 0; x < window.innerWidth; i++, x = i * gauge.label) label(top, "left", x, String(i * gauge.step));
      for (let i = 1, y = gauge.label; y < window.innerHeight; i++, y = i * gauge.label) label(left, "top", y - size, String(i * gauge.step));
      /*  */
      top.appendChild(markx);
      left.appendChild(marky);
    }
  };
})();
