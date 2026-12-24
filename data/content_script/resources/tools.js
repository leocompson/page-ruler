(function () {
  if (typeof config === "undefined" || config.loaded.tools) return;
  /*  */
  config.loaded.tools = true;
  /*  */
  config.ruler.tools = {
    "element": {},
    "opened": false,
    "fields": [
      {"key": "rulertheme", "label": "Colors", "values": [["auto", "Auto"], ["light", "Light bars"], ["dark", "Dark bars"]]},
      {"key": "rulercolor", "label": "Highlight", "values": [["yellow", "Yellow"], ["blue", "Blue"], ["green", "Green"], ["red", "Red"], ["pink", "Pink"]]},
      {"key": "rulerlines", "label": "Lines", "values": [["soft", "Soft"], ["medium", "Medium"], ["strong", "Strong"]]},
      {"key": "rulerwidth", "label": "Width", "values": [["1px", "1px"], ["2px", "2px"], ["3px", "3px"], ["4px", "4px"]]},
      {"key": "rulersize", "label": "Size", "values": [["small", "Small"], ["normal", "Normal"], ["large", "Large"]]},
      {"key": "ruleropacity", "label": "Opacity", "values": [["soft", "Soft"], ["normal", "Normal"], ["solid", "Solid"]]},
      {"key": "rulerfont", "label": "Font", "values": [["system", "System"], ["sans", "Sans"], ["verdana", "Verdana"], ["tahoma", "Tahoma"], ["trebuchet", "Trebuchet MS"], ["serif", "Serif"], ["times", "Times New Roman"], ["palatino", "Palatino"], ["mono", "Mono"], ["courier", "Courier New"], ["comic", "Comic Sans MS"]]},
      {"key": "rulerlabelsize", "label": "Label Size", "default": config.ruler.rulers.default().size, "values": [["10px", "10px"], ["11px", "11px"], ["12px", "12px"], ["13px", "13px"], ["14px", "14px"], ["15px", "15px"], ["16px", "16px"], ["18px", "18px"], ["20px", "20px"]]},
      {"key": "rulerlabelweight", "label": "Label Weight", "default": config.ruler.rulers.default().weight, "values": [["300", "Light"], ["400", "Normal"], ["500", "Medium"], ["600", "Semibold"], ["700", "Bold"], ["800", "Extra Bold"], ["900", "Black"]]},
      {"key": "rulerlabelcolor", "label": "Label Color", "values": [["default", "Default"], ["black", "Black"], ["darkgray", "Dark Gray"], ["gray", "Gray"], ["brown", "Brown"], ["red", "Red"], ["orange", "Orange"], ["gold", "Gold"], ["green", "Green"], ["teal", "Teal"], ["blue", "Blue"], ["indigo", "Indigo"], ["purple", "Purple"], ["pink", "Pink"]]}
    ],
    "placements": [
      ["grayscale", "Grayscale"],
      ["colorful", "Colorful"],
      ["circular", "Circular"],
      ["linear", "Linear"],
      ["angular", "Angular"],
      ["minimal", "Minimal"],
      ["guides", "Guides"],
      ["percent", "Percent"],
      ["spotlight", "Spotlight"],
      ["ticks", "Rulers"],
      ["insets", "Insets"],
      ["area", "Area"]
    ],
    "unit": {"key": "rulerunit", "label": "Units", "values": [["px", "px"], ["mm", "mm"], ["cm", "cm"], ["in", "in"], ["pt", "pt"], ["pc", "pc"]]},
    "mode": function () {
      return config.options.rulerpanel === "style" ? "style" : "placement";
    },
    "color": function () {
      const mode = config.ruler.rulers.pick(config.options.rulertheme, ["auto", "light", "dark"], "auto");
      return mode === "dark" || (mode === "auto" && config.ruler.rulers.pagedark());
    },
    "outside": function (e) {
      const tools = config.ruler.tools;
      if (!tools.opened) return;
      /*  */
      if (config.ruler.ui(e.target)) return;
      /*  */
      tools.close();
    },
    "theme": function () {
      const html = document.documentElement;
      if (!config.ruler.tools.element.panel) return;
      /*  */
      if (config.ruler.tools.color()) html.setAttribute("rulermode-style-dark", '');
      else html.removeAttribute("rulermode-style-dark");
    },
    "placement": function () {
      const options = config.options;
      /*  */
      if (options.colorful) return "colorful";
      if (options.grayscale) return "grayscale";
      if (options.circular) return "circular";
      if (options.linear) return "linear";
      if (options.angular) return "angular";
      if (options.minimal) return "minimal";
      if (options.guides) return "guides";
      if (options.percent) return "percent";
      if (options.spotlight) return "spotlight";
      if (options.ticks) return "ticks";
      if (options.insets) return "insets";
      if (options.area) return "area";
      /*  */
      return "grayscale";
    },
    "position": function () {
      const tools = config.ruler.tools;
      const panel = tools.element.panel;
      const pill = config.ruler.element.info;
      /*  */
      if (!panel || !pill) return;
      /*  */
      const gap = 5;
      const edge = 10;
      const rect = pill.getBoundingClientRect();
      const box = panel.getBoundingClientRect();
      /*  */
      let top = rect.bottom + gap;
      let left = rect.left;
      /*  */
      if (top + box.height > window.innerHeight - edge) top = Math.max(edge, window.innerHeight - box.height - edge);
      if (left + box.width > window.innerWidth - edge) left = Math.max(edge, window.innerWidth - box.width - edge);
      /*  */
      panel.style.top = Math.round(top) + "px";
      panel.style.left = Math.round(left) + "px";
    },
    "close": function () {
      const tools = config.ruler.tools;
      const gear = config.ruler.element.gear;
      /*  */
      tools.opened = false;
      if (tools.element.panel) tools.element.panel.removeAttribute("visible");
      if (gear) gear.setAttribute("aria-expanded", "false");
      document.documentElement.removeAttribute("rulermode-style-dark");
    },
    "destroy": function () {
      const tools = config.ruler.tools;
      /*  */
      if (tools.element.panel) {
        window.removeEventListener("resize", tools.position);
        document.removeEventListener("mousedown", tools.outside, true);
        tools.element.panel.remove();
      }
      /*  */
      tools.element = {};
      tools.opened = false;
      document.documentElement.removeAttribute("rulermode-style-dark");
      if (config.ruler.element.gear) config.ruler.element.gear.setAttribute("aria-expanded", "false");
    },
    "sync": function () {
      const html = document.documentElement;
      const tools = config.ruler.tools;
      const gear = config.ruler.element.gear;
      if (html.getAttribute("rulermode") === null) return;
      /*  */
      const mode = tools.mode();
      const label = mode === "style" ? "Ruler style" : "Placement";
      /*  */
      if (config.options.rulertool === false) html.setAttribute("rulermode-tool", "off");
      else html.removeAttribute("rulermode-tool");
      if (config.options.rulerinfo === false) html.setAttribute("rulermode-info", "off");
      else html.removeAttribute("rulermode-info");
      if (config.options.rulerinfogrow === false) html.removeAttribute("rulermode-info-grow");
      else html.setAttribute("rulermode-info-grow", '');
      /*  */
      if (gear) {
        gear.title = label;
        gear.setAttribute("aria-label", label);
      }
      /*  */
      if (config.options.rulertool === false || config.options.rulerinfo === false) tools.close();
      if (tools.element.panel && tools.element.mode !== mode) tools.destroy();
      if (!tools.element.panel) return;
      /*  */
      const elements = tools.element;
      if (gear) gear.setAttribute("aria-expanded", tools.opened ? "true" : "false");
      if (elements.rulers) elements.rulers.checked = config.options.rulers === true;
      if (elements.scroll) elements.scroll.checked = config.options.scroll === true;
      /*  */
      tools.theme();
      /*  */
      for (let i = 0; i < tools.fields.length; i++) {
        const field = tools.fields[i];
        const select = elements[field.key];
        if (!select) continue;
        /*  */
        const list = [];
        for (let j = 0; j < field.values.length; j++) list.push(field.values[j][0]);
        select.value = config.ruler.rulers.pick(config.options[field.key], list, field["default"] || field.values[0][0]);
      }
      /*  */
      if (elements.rulerunit) elements.rulerunit.value = config.ruler.units.pick(config.options.rulerunit);
      if (elements.unitrow) {
        if (config.options.rulerunitcard === false) elements.unitrow.style.setProperty("display", "none", "important");
        else elements.unitrow.style.removeProperty("display");
      }
      /*  */
      if (elements.placement) elements.placement.value = tools.placement();
      if (tools.opened) tools.position();
    },
    "send": function (key, value) {
      const data = {};
      data[key] = value;
      config.ruler.tools.apply(data);
      config.ruler.tools.redraw();
    },
    "apply": function (data) {
      const tools = config.ruler.tools;
      for (let key in data) config.options[key] = data[key];
      /*  */
      config.ruler.rulers.apply();
      tools.sync();
      background.send("style", data);
    },
    "place": function (value) {
      const tools = config.ruler.tools;
      const data = {};
      /*  */
      for (let i = 0; i < tools.placements.length; i++) {
        const key = tools.placements[i][0];
        data[key] = key === value;
      }
      /*  */
      tools.apply(data);
      tools.redraw();
    },
    "redraw": function () {
      if (config.ruler.start.x === null || config.ruler.start.y === null) return;
      config.ruler.input.move({"type": "render"});
    },
    "check": function (key, label) {
      const tools = config.ruler.tools;
      const row = document.createElement("label");
      const box = document.createElement("input");
      const text = document.createElement("span");
      /*  */
      row.className = "rulermode-style-check";
      box.id = "rulermode-tools-" + key;
      box.name = "rulermode-" + key;
      box.type = "checkbox";
      text.textContent = label;
      /*  */
      row.appendChild(box);
      row.appendChild(text);
      /*  */
      box.addEventListener("change", function () {
        tools.send(key, box.checked);
      });
      /*  */
      tools.element[key] = box;
      return row;
    },
    "select": function (field) {
      const tools = config.ruler.tools;
      const row = document.createElement("div");
      const label = document.createElement("label");
      const select = document.createElement("select");
      /*  */
      row.className = "rulermode-style-row";
      label.className = "rulermode-style-label";
      select.id = "rulermode-tools-" + field.key;
      select.name = "rulermode-" + field.key;
      select.className = "rulermode-style-select";
      label.textContent = field.label;
      label.setAttribute("for", select.id);
      select.setAttribute("aria-label", field.label);
      /*  */
      for (let i = 0; i < field.values.length; i++) {
        const option = document.createElement("option");
        option.value = field.values[i][0];
        option.textContent = field.values[i][1];
        select.appendChild(option);
      }
      /*  */
      row.appendChild(label);
      row.appendChild(select);
      /*  */
      select.addEventListener("change", function () {
        if (field.placement) tools.place(select.value);
        else tools.send(field.key, select.value);
      });
      /*  */
      tools.element[field.key] = select;
      return row;
    },
    "build": function () {
      const tools = config.ruler.tools;
      const mode = tools.mode();
      const panel = document.createElement("div");
      /*  */
      panel.className = "rulermode-style";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", mode === "style" ? "Ruler style" : "Placement");
      /*  */
      panel.addEventListener("mousedown", function (e) {
        e.stopPropagation();
      });
      /*  */
      panel.addEventListener("touchstart", function (e) {
        e.stopPropagation();
      });
      /*  */
      panel.addEventListener("mousemove", function (e) {
        e.stopPropagation();
      });
      /*  */
      panel.addEventListener("mouseenter", function () {
        const visible = config.ruler.snap.box && config.ruler.snap.box.style.display !== "none";
        /*  */
        config.ruler.cursor.x = null;
        config.ruler.cursor.y = null;
        config.ruler.snap.hide();
        if (visible && !config.ruler.active) config.ruler.info.refresh();
      });
      /*  */
      panel.appendChild(tools.check("rulers", "Gauges"));
      if (mode === "style") {
        for (let i = 0; i < tools.fields.length; i++) panel.appendChild(tools.select(tools.fields[i]));
      } else {
        panel.appendChild(tools.check("scroll", "Move metrics"));
        panel.appendChild(tools.select({"key": "placement", "label": "Placement", "values": tools.placements, "placement": true}));
      }
      /*  */
      const unitrow = tools.select(tools.unit);
      tools.element.unitrow = unitrow;
      panel.appendChild(unitrow);
      /*  */
      document.body.appendChild(panel);
      window.addEventListener("resize", tools.position);
      document.addEventListener("mousedown", tools.outside, true);
      tools.element.panel = panel;
      tools.element.mode = mode;
      /*  */
      return panel;
    },
    "start": function () {
      const tools = config.ruler.tools;
      if (config.options.rulertool === false || config.options.rulerinfo === false) return;
      /*  */
      if (tools.element.panel && tools.element.mode !== tools.mode()) tools.destroy();
      if (!tools.element.panel) tools.build();
      /*  */
      tools.sync();
      tools.opened = true;
      tools.element.panel.setAttribute("visible", '');
      if (config.ruler.element.gear) config.ruler.element.gear.setAttribute("aria-expanded", "true");
      /*  */
      tools.theme();
      tools.position();
    },
    "toggle": function (e) {
      if (e && e.stopPropagation) e.stopPropagation();
      /*  */
      if (config.ruler.tools.opened) config.ruler.tools.close();
      else config.ruler.tools.start();
    },
    "remove": function () {
      const html = document.documentElement;
      /*  */
      config.ruler.tools.destroy();
      html.removeAttribute("rulermode-tool");
      html.removeAttribute("rulermode-info");
      html.removeAttribute("rulermode-info-grow");
    }
  };
})();
