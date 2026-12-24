(function () {
  if (typeof config === "undefined" || config.loaded.units) return;
  /*  */
  config.loaded.units = true;
  /*  */
  const gauges = {
    "pc": [1, 5, 10],
    "mm": [1, 10, 50],
    "cm": [0.5, 1, 5],
    "px": [10, 50, 100],
    "pt": [10, 50, 100],
    "in": [0.125, 0.5, 1]
  };
  /*  */
  const units = {
    "px": {"factor": 1, "decimals": 0, "area": 0},
    "in": {"factor": 1 / 96, "decimals": 2, "area": 2},
    "pc": {"factor": 6 / 96, "decimals": 2, "area": 2},
    "pt": {"factor": 72 / 96, "decimals": 0, "area": 0},
    "cm": {"factor": 2.54 / 96, "decimals": 2, "area": 1},
    "mm": {"factor": 25.4 / 96, "decimals": 1, "area": 0}
  };
  /*  */
  config.ruler.units = {
    "list": [
      "px",
      "mm",
      "cm",
      "in",
      "pt",
      "pc"
    ],
    "rem": function (px, base) {
      return config.ruler.units.round(px / base, 2) + "rem";
    },
    "rempair": function (a, b, base) {
      return config.ruler.units.round(a / base, 2) + " × " + config.ruler.units.round(b / base, 2) + " rem";
    },
    "pick": function (value) {
      const list = config.ruler.units.list;
      return list.indexOf(value) !== -1 ? value : "px";
    },
    "label": function (px, unit) {
      const id = config.ruler.units.pick(unit);
      return config.ruler.units.number(px, id) + id;
    },
    "bare": function (px, unit) {
      const id = config.ruler.units.pick(unit);
      return id === "px" ? config.ruler.units.number(px, id) : config.ruler.units.label(px, id);
    },
    "round": function (value, decimals) {
      const power = Math.pow(10, decimals);
      const out = Math.round(value * power) / power;
      /*  */
      return out === 0 ? 0 : out;
    },
    "pair": function (a, b, unit) {
      const id = config.ruler.units.pick(unit);
      const pair = config.ruler.units.number(a, id) + " × " + config.ruler.units.number(b, id);
      /*  */
      return id === "px" ? pair : pair + " " + id;
    },
    "corner": function (x, y, unit) {
      const id = config.ruler.units.pick(unit);
      /*  */
      if (id === "px") return "x " + config.ruler.units.number(x, id) + " · y " + config.ruler.units.number(y, id);
      return "x " + config.ruler.units.label(x, id) + " · y " + config.ruler.units.label(y, id);
    },
    "number": function (px, unit, decimals) {
      const id = config.ruler.units.pick(unit);
      const data = units[id];
      const digits = decimals !== undefined ? decimals : data.decimals;
      /*  */
      return String(config.ruler.units.round(px * data.factor, digits));
    },
    "area": function (width, height, unit) {
      const id = config.ruler.units.pick(unit);
      const data = units[id];
      /*  */
      if (id === "px") return "area " + Math.round(width * height) + " px²";
      const value = width * height * data.factor * data.factor;
      /*  */
      return "area " + config.ruler.units.round(value, data.area) + " " + id + "²";
    },
    "gauge": function (unit) {
      const id = config.ruler.units.pick(unit);
      const data = units[id];
      const steps = gauges[id];
      /*  */
      return {
        "step": steps[2],
        "minor": config.ruler.units.round(steps[0] / data.factor, 3),
        "major": config.ruler.units.round(steps[1] / data.factor, 3),
        "label": config.ruler.units.round(steps[2] / data.factor, 3)
      };
    }
  };
})();
