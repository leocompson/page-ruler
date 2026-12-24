(function () {
  if (typeof config === "undefined" || config.loaded.input) return;
  /*  */
  config.loaded.input = true;
  /*  */
  config.ruler.input = {
    "leave": function (e) {
      const visible = config.ruler.snap.box && config.ruler.snap.box.style.display !== "none";
      /*  */
      config.ruler.cursor.x = null;
      config.ruler.cursor.y = null;
      if (!config.ruler.active) config.ruler.snap.hide();
      if (visible && !config.ruler.active) config.ruler.info.refresh();
      config.ruler.input.end(e);
    },
    "queue": function (e) {
      config.ruler.pending = e;
      /*  */
      if (config.ruler.frame) return;
      config.ruler.frame = requestAnimationFrame(function () {
        config.ruler.frame = null;
        const event = config.ruler.pending;
        config.ruler.pending = null;
        /*  */
        if (event) {
          if (config.ruler.ui(event.target)) {
            const visible = config.ruler.snap.box && config.ruler.snap.box.style.display !== "none";
            /*  */
            config.ruler.cursor.x = null;
            config.ruler.cursor.y = null;
            config.ruler.snap.hide();
            if (visible && !config.ruler.active) config.ruler.info.refresh();
            return;
          }
          /*  */
          if (event.type === "mousemove" && config.options.rulers) config.ruler.rulers.cursor(event.clientX, event.clientY);
          config.ruler.input.hover(event);
          config.ruler.input.move(event);
        }
      });
    },
    "point": function (e) {
      let clientX = null;
      let clientY = null;
      /*  */
      if (e.clientX !== undefined && e.clientY !== undefined) {
        clientX = e.clientX;
        clientY = e.clientY;
      } else if (e.touches && e.touches.length) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if (e.changedTouches && e.changedTouches.length) {
        clientX = e.changedTouches[0].clientX;
        clientY = e.changedTouches[0].clientY;
      }
      /*  */
      if (clientX === null || clientY === null) return null;
      return {"x": clientX + window.scrollX, "y": clientY + window.scrollY};
    },
    "copy": function () {
      if (config.ruler.start.x === null || config.ruler.origin.x === null) return;
      /*  */
      const units = config.ruler.units;
      const unit = units.pick(config.options.rulerunit);
      const size = units.pair(config.ruler.width, config.ruler.height, unit);
      const at = "(" + units.number(config.ruler.origin.x, unit) + ", " + units.number(config.ruler.origin.y, unit) + ")";
      const text = unit === "px" ? size + " px at " + at : size + " at " + at + " " + unit;
      /*  */
      const done = function (ok) {
        config.ruler.input.flash(ok ? "Copied " + size : "Copy failed");
      };
      /*  */
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          done(true);
        }, function () {
          done(config.ruler.input.exec(text));
        });
      } else {
        done(config.ruler.input.exec(text));
      }
    },
    "hover": function (e) {
      if (e.type !== "mousemove") return;
      /*  */
      if (typeof e.clientX === "number" && typeof e.clientY === "number") {
        config.ruler.cursor.x = e.clientX;
        config.ruler.cursor.y = e.clientY;
      }
      /*  */
      const visible = config.ruler.snap.box && config.ruler.snap.box.style.display !== "none";
      if (!config.options.snap || config.ruler.active) {
        config.ruler.snap.hide();
        if (visible && !config.ruler.active) config.ruler.info.refresh();
        return;
      }
      /*  */
      if (e.altKey) {
        config.ruler.snap.hide();
        config.ruler.info.refresh();
        return;
      }
      /*  */
      const element = config.page.is.target(e.clientX, e.clientY);
      const invalid = !element || element === document.documentElement || element === document.body;
      /*  */
      if (invalid) {
        config.ruler.snap.hide();
        config.ruler.info.refresh();
        return;
      }
      /*  */
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        config.ruler.snap.hide();
        config.ruler.info.refresh();
        return;
      }
      /*  */
      config.ruler.snap.show(element, rect);
      config.ruler.info.set(config.ruler.describe(element) + " · " + config.ruler.units.pair(rect.width, rect.height, config.options.rulerunit));
    },
    "exec": function (text) {
      const area = document.createElement("textarea");
      /*  */
      area.value = text;
      area.className = "rulermode-copy";
      document.body.appendChild(area);
      area.select();
      /*  */
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      /*  */
      area.remove();
      return ok;
    },
    "flash": function (text) {
      config.ruler.info.set(text);
      /*  */
      if (config.ruler.timeout) clearTimeout(config.ruler.timeout);
      config.ruler.timeout = setTimeout(function () {
        config.ruler.timeout = null;
        config.ruler.info.refresh();
      }, 900);
    },
    "end": function (e) {
      if (e && e.cancelable) e.preventDefault();
      /*  */
      const measured = config.ruler.start.x !== null && config.ruler.start.y !== null;
      const dx = Math.abs(config.ruler.current.x - config.ruler.start.x);
      const dy = Math.abs(config.ruler.current.y - config.ruler.start.y);
      const clicked = config.ruler.active && measured && dx < 4 && dy < 4;
      const snapped = clicked && config.options.snap && !config.ruler.press.alt && config.ruler.press.element;
      /*  */
      config.ruler.active = false;
      /*  */
      if (snapped) {
        const rect = config.ruler.press.rect;
        config.ruler.start.x = rect.left + window.scrollX;
        config.ruler.start.y = rect.top + window.scrollY;
        config.ruler.current.x = config.ruler.start.x + rect.width;
        config.ruler.current.y = config.ruler.start.y + rect.height;
        config.ruler.input.move({"type": "render"});
      } else if (clicked) {
        config.ruler.reset();
      }
      /*  */
      config.ruler.info.refresh();
    },
    "init": function (e) {
      if (e.type === "mousedown" && e.button !== 0) return;
      if (config.ruler.ui(e.target)) return;
      if (e.cancelable) e.preventDefault();
      /*  */
      const point = config.ruler.input.point(e);
      if (!point) return;
      /*  */
      const view = {"x": point.x - window.scrollX, "y": point.y - window.scrollY};
      const flag = config.options.adjust && config.page.is.dark(view.x, view.y);
      /*  */
      config.ruler.active = true;
      config.ruler.stroke.color = flag ? "rgb(255 255 255 / 50%)" : "rgb(0 0 0 / 50%)";
      /*  */
      config.ruler.press.alt = e.altKey === true;
      config.ruler.press.rect = config.ruler.snapped.rect;
      config.ruler.press.element = config.ruler.snapped.element;
      /*  */
      config.ruler.start.x = point.x;
      config.ruler.start.y = point.y;
      config.ruler.current.x = point.x;
      config.ruler.current.y = point.y;
      /*  */
      config.ruler.snap.hide();
      /*  */
      config.ruler.element.rect.style.width = 0;
      config.ruler.element.rect.style.height = 0;
      config.ruler.element.rect.textContent = '';
      config.ruler.element.rect.style.borderWidth = 0;
      /*  */
      config.ruler.element.circle.style.width = 0;
      config.ruler.element.circle.style.height = 0;
      config.ruler.element.circle.textContent = '';
      config.ruler.element.circle.style.borderWidth = 0;
    },
    "position": function () {
      if (config.ruler.start.x === null || config.ruler.start.y === null) return;
      if (!config.ruler.element.rect || !config.ruler.element.circle) return;
      /*  */
      config.ruler.input.move({"type": "render"});
    }
  };
})();
