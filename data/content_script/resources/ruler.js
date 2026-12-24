(function () {
  if (typeof config === "undefined" || config.loaded.ruler) return;
  /*  */
  config.loaded.ruler = true;
  config.ruler = {
    "base": 16,
    "element": {},
    "frame": null,
    "width": null,
    "height": null,
    "radius": null,
    "active": false,
    "pending": null,
    "timeout": null,
    "themeTimer": null,
    "stroke": {
      "color": null
    },
    "start": {
      "x": null, 
      "y": null
    },
    "current": {
      "x": null, 
      "y": null
    },
    "origin": {
      "x": null, 
      "y": null
    },
    "cursor": {
      "x": null, 
      "y": null
    },
    "snapped": {
      "rect": null,
      "element": null
    },
    "press": {
      "alt": false,
      "rect": null,
      "element": null
    },
    "owns": function (element) {
      for (let el = element; el && el !== document.documentElement; el = el.parentElement) {
        const value = el.getAttribute ? el.getAttribute("class") : null;
        /*  */
        if (value) {
          const list = value.split(/\s+/);
          for (let i = 0; i < list.length; i++) {
            if (list[i].indexOf("rulermode") === 0) return true;
          }
        }
      }
      /*  */
      return false;
    },
    "ui": function (element) {
      for (let el = element; el && el !== document.documentElement; el = el.parentElement) {
        const value = el.getAttribute ? el.getAttribute("class") : null;
        /*  */
        if (value) {
          const list = value.split(/\s+/);
          for (let i = 0; i < list.length; i++) {
            if (list[i].indexOf("rulermode-info") === 0 || list[i].indexOf("rulermode-style") === 0) return true;
          }
        }
      }
      /*  */
      return false;
    },
    "describe": function (element) {
      const tag = element.tagName ? element.tagName.toLowerCase() : "node";
      const id = element.id ? "#" + element.id : '';
      return tag + id;
    },
    "reset": function (e) {
      if (e && e.target && e.target.nodeType && config.ruler.ui(e.target)) return;
      config.ruler.width = 0;
      config.ruler.height = 0;
      config.ruler.radius = 0;
      config.ruler.active = false;
      config.ruler.start.x = null;
      config.ruler.start.y = null;
      config.ruler.cursor.x = null;
      config.ruler.cursor.y = null;
      config.ruler.origin.x = null;
      config.ruler.origin.y = null;
      config.ruler.current.x = null;
      config.ruler.current.y = null;
      config.ruler.press.alt = false;
      config.ruler.press.rect = null;
      config.ruler.press.element = null;
      /*  */
      if (config.ruler.element.rect) {
        config.ruler.element.rect.textContent = '';
        config.ruler.element.rect.style.display = "none";
        config.ruler.element.rect.removeAttribute("visible");
        config.ruler.element.rect.removeAttribute("placement");
      }
      /*  */
      if (config.ruler.element.circle) {
        config.ruler.element.circle.textContent = '';
        config.ruler.element.circle.style.display = "none";
        config.ruler.element.circle.removeAttribute("placement");
      }
      /*  */
      if (config.ruler.element.guides) config.ruler.element.guides.style.display = "none";
      if (config.ruler.element.ticks) config.ruler.element.ticks.style.display = "none";
      /*  */
      config.ruler.info.refresh();
    },
    "keydown": function (e) {
      const tools = config.ruler.tools;
      const inside = config.ruler.ui(e.target);
      /*  */
      if (tools && tools.opened) {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (e.cancelable) e.preventDefault();
          tools.close();
          return;
        }
        /*  */
        if (inside) {
          e.stopPropagation();
          return;
        }
      }
      /*  */
      e.stopPropagation();
      /*  */
      const measured = config.ruler.start.x !== null && config.ruler.start.y !== null;
      const arrow = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.key) !== -1;
      /*  */
      if (e.key === "Escape") {
        if (e.cancelable) e.preventDefault();
        background.send("escape", {"state": "OFF"});
      }
      /*  */
      if (e.key === "Home" && measured) {
        if (e.cancelable) e.preventDefault();
        config.ruler.reset();
      }
      /*  */
      if (e.key === "c" || e.key === "C") {
        if (!e.ctrlKey && !e.metaKey && !e.altKey && measured) {
          if (e.cancelable) e.preventDefault();
          config.ruler.input.copy();
        }
      }
      /*  */
      if (arrow && measured) {
        if (e.cancelable) e.preventDefault();
        /*  */
        const step = e.shiftKey ? 10 : 1;
        if (e.key === "ArrowUp") config.ruler.input.move({"stepX": 0, "stepY": -step, "type": "keydown"});
        if (e.key === "ArrowDown") config.ruler.input.move({"stepX": 0, "stepY": +step, "type": "keydown"});
        if (e.key === "ArrowLeft") config.ruler.input.move({"stepX": -step, "stepY": 0, "type": "keydown"});
        if (e.key === "ArrowRight") config.ruler.input.move({"stepX": +step, "stepY": 0, "type": "keydown"});
      }
    },
    "build": function () {
      config.ruler.element.labels = {};
      config.ruler.element.rect = document.createElement("div");
      config.ruler.element.ticks = document.createElement("div");
      config.ruler.element.tickX = document.createElement("div");
      config.ruler.element.tickY = document.createElement("div");
      config.ruler.element.circle = document.createElement("div");
      config.ruler.element.guides = document.createElement("div");
      config.ruler.element.container = document.createElement("div");
      config.ruler.element.section = document.createElement("section");
      /*  */
      ["a", "b", "c", "d", "e", "f", "angle"].forEach(function (id) {
        config.ruler.element.labels[id] = document.createElement("div");
      });
      /*  */
      ["left", "right", "top", "bottom"].forEach(function (id) {
        const line = document.createElement("div");
        const axis = id === "left" || id === "right" ? "x" : "y";
        line.className = "rulermode-guide";
        line.setAttribute("axis", axis);
        config.ruler.element["guide" + id.charAt(0).toUpperCase() + id.slice(1)] = line;
        config.ruler.element.guides.appendChild(line);
      });
      /*  */
      config.ruler.element.ticks.className = "rulermode-ticks";
      config.ruler.element.circle.className = "rulermode-circle";
      config.ruler.element.guides.className = "rulermode-guides";
      config.ruler.element.rect.className = "rulermode-rectangle";
      config.ruler.element.tickX.className = "rulermode-tickband";
      config.ruler.element.tickY.className = "rulermode-tickband";
      config.ruler.element.tickX.setAttribute("axis", "x");
      config.ruler.element.tickY.setAttribute("axis", "y");
      config.ruler.element.ticks.appendChild(config.ruler.element.tickX);
      config.ruler.element.ticks.appendChild(config.ruler.element.tickY);
      config.ruler.element.container.className = "rulermode-container";
      /*  */
      document.body.appendChild(config.ruler.element.container);
      document.body.appendChild(config.ruler.element.circle);
      document.body.appendChild(config.ruler.element.guides);
      document.body.appendChild(config.ruler.element.ticks);
      document.body.appendChild(config.ruler.element.rect);
      /*  */
      config.ruler.snap.build();
      config.ruler.rulers.build();
    },
    "info": {
      "icon": function () {
        const namespace = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(namespace, "svg");
        const lines = document.createElementNS(namespace, "path");
        const knobs = ["9,4", "5,8", "11,12"];
        /*  */
        svg.setAttribute("viewBox", "0 0 16 16");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "1.6");
        svg.setAttribute("stroke-linecap", "round");
        lines.setAttribute("d", "M2 4h5M11 4h3M2 8h1M7 8h7M2 12h7M13 12h1");
        svg.appendChild(lines);
        /*  */
        for (let i = 0; i < knobs.length; i++) {
          const knob = document.createElementNS(namespace, "circle");
          knob.setAttribute("cx", knobs[i].split(",")[0]);
          knob.setAttribute("cy", knobs[i].split(",")[1]);
          knob.setAttribute("r", "1.8");
          svg.appendChild(knob);
        }
        /*  */
        return svg;
      },
      "remove": function () {
        background.send("button", {"icon": "OFF"});
        /*  */
        if (config.ruler.element.info) config.ruler.element.info.remove();
        config.ruler.element.info = null;
        config.ruler.element.infotext = null;
        config.ruler.element.gear = null;
      },
      "add": function () {
        background.send("button", {"icon": "ON"});
        const info = document.createElement("div");
        const text = document.createElement("span");
        const gear = document.createElement("button");
        /*  */
        info.className = "rulermode-info";
        text.className = "rulermode-info-text";
        gear.className = "rulermode-info-gear";
        text.textContent = "Drag to measure · Esc exit";
        gear.type = "button";
        gear.title = "Placement";
        gear.setAttribute("aria-label", "Placement");
        gear.setAttribute("aria-expanded", "false");
        gear.appendChild(config.ruler.info.icon());
        gear.addEventListener("mousedown", function (e) {
          e.stopPropagation();
        });
        gear.addEventListener("click", config.ruler.tools.toggle);
        /*  */
        info.appendChild(text);
        info.appendChild(gear);
        /*  */
        config.ruler.element.info = info;
        config.ruler.element.infotext = text;
        config.ruler.element.gear = gear;
        document.body.appendChild(info);
      },
      "set": function (value) {
        if (config.ruler.element.infotext) config.ruler.element.infotext.textContent = value;
      },
      "refresh": function () {
        const measured = config.ruler.start.x !== null && config.ruler.start.y !== null;
        /*  */
        if (measured) {
          config.ruler.info.set(config.ruler.units.pair(config.ruler.width, config.ruler.height, config.options.rulerunit) + " · Esc exit");
        } else {
          config.ruler.info.set("Drag to measure · Esc exit");
        }
      }
    },
    "rem": {
      "apply": function () {
        const active = config.options.rem && document.documentElement.getAttribute("rulermode") !== null;
        /*  */
        if (active) document.documentElement.setAttribute("rulermode-rem", '');
        else document.documentElement.removeAttribute("rulermode-rem");
      }
    },
    "hide": function () {
      config.ruler.tools.remove();
      config.ruler.info.remove();
      config.ruler.snap.remove();
      config.ruler.rulers.remove();
      /*  */
      if (config.ruler.frame) {
        cancelAnimationFrame(config.ruler.frame);
        config.ruler.frame = null;
      }
      /*  */
      if (config.ruler.timeout) {
        clearTimeout(config.ruler.timeout);
        config.ruler.timeout = null;
      }
      /*  */
      if (config.ruler.themeTimer) {
        clearTimeout(config.ruler.themeTimer);
        config.ruler.themeTimer = null;
      }
      /*  */
      config.ruler.pending = null;
      config.ruler.reset();
      /*  */
      if (config.ruler.element.rect) config.ruler.element.rect.remove();
      if (config.ruler.element.circle) config.ruler.element.circle.remove();
      if (config.ruler.element.guides) config.ruler.element.guides.remove();
      if (config.ruler.element.ticks) config.ruler.element.ticks.remove();
      if (config.ruler.element.container) config.ruler.element.container.remove();
      /*  */
      config.ruler.element = {};
      /*  */
      document.removeEventListener("dblclick", config.ruler.reset);
      document.removeEventListener("mouseup", config.ruler.input.end);
      document.removeEventListener("mousedown", config.ruler.input.init);
      document.removeEventListener("keydown", config.ruler.keydown, true);
      document.removeEventListener("touchcancel", config.ruler.input.end);
      document.removeEventListener("mousemove", config.ruler.input.queue);
      /*  */
      document.removeEventListener("touchend", config.ruler.input.end);
      document.removeEventListener("touchmove", config.ruler.input.queue);
      document.removeEventListener("touchstart", config.ruler.input.init);
      /*  */
      window.removeEventListener("blur", config.ruler.input.end);
      window.removeEventListener("scroll", config.action.scroll);
      window.removeEventListener("resize", config.ruler.rulers.onresize);
      /*  */
      document.documentElement.removeEventListener("mouseleave", config.ruler.input.leave);
      /*  */
      document.documentElement.removeAttribute("rulermode");
      document.documentElement.removeAttribute("rulermode-rem");
      document.documentElement.removeAttribute("rulermode-rulers");
      document.documentElement.removeAttribute("rulermode-ruler-font");
      document.documentElement.removeAttribute("rulermode-ruler-size");
      document.documentElement.removeAttribute("rulermode-rulers-dark");
      document.documentElement.removeAttribute("rulermode-ruler-color");
      document.documentElement.removeAttribute("rulermode-ruler-lines");
      document.documentElement.removeAttribute("rulermode-ruler-width");
      document.documentElement.removeAttribute("rulermode-ruler-opacity");
      document.documentElement.removeAttribute("rulermode-label-size");
      document.documentElement.removeAttribute("rulermode-label-weight");
      document.documentElement.removeAttribute("rulermode-label-color");
      document.documentElement.removeAttribute("rulermode-info-grow");
      document.documentElement.style.removeProperty("--ruler-label-width");
      document.documentElement.style.removeProperty("--ruler-label-height");
      document.documentElement.style.removeProperty("--ruler-label-leading");
    },
    "show": function () {
      let target = document.querySelector(".rulermode-container");
      /*  */
      if (!target) {
        config.ruler.base = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
        config.ruler.build();
        config.ruler.info.add();
        /*  */
        document.addEventListener("dblclick", config.ruler.reset);
        document.addEventListener("mouseup", config.ruler.input.end);
        document.addEventListener("mousedown", config.ruler.input.init);
        document.addEventListener("mousemove", config.ruler.input.queue);
        document.addEventListener("keydown", config.ruler.keydown, true);
        document.addEventListener("touchcancel", config.ruler.input.end, {"passive": false});
        /*  */
        document.addEventListener("touchend", config.ruler.input.end, {"passive": false});
        document.addEventListener("touchmove", config.ruler.input.queue, {"passive": false});
        document.addEventListener("touchstart", config.ruler.input.init, {"passive": false});
        /*  */
        document.documentElement.setAttribute("rulermode", '');
        window.addEventListener("scroll", config.action.scroll);
        window.addEventListener("blur", config.ruler.input.end);
        window.addEventListener("resize", config.ruler.rulers.onresize);
        /*  */
        document.documentElement.addEventListener("mouseleave", config.ruler.input.leave);
        /*  */
        config.ruler.rulers.apply();
        config.ruler.rem.apply();
        config.ruler.tools.sync();
      }
    }
  };
})();
