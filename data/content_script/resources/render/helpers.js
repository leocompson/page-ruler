(function () {
  if (typeof config === "undefined" || config.render) return;
  /*  */
  config.render = {
    "helpers": {
      "value": function (text, number) {
        const units = config.ruler.units;
        const value = units.label(number, text.unit);
        if (!text.rem) return value;
        /*  */
        const base = text.base ? text.base : 16;
        return value + " · " + units.rem(number, base);
      },
      "char": function (text, length) {
        return length * (text.charWidth ? text.charWidth : 9.4);
      },
      "cap": function (text, value) {
        return Math.round(value * (text.scale ? text.scale : 1));
      },
      "stack": function (text, x, y, slots) {
        for (let i = 0; i < slots.length; i++) {
          slots[i][0].style.left = (x + slots[i][1] * (text.width + text.spacing)) + "px";
          slots[i][0].style.top = (y + slots[i][2] * (text.height + text.spacing)) + "px";
        }
      },
      "fit": function (text, labels) {
        let longest = 0;
        const widths = [];
        /*  */
        for (let i = 0; i < labels.length; i++) {
          const length = labels[i].textContent ? labels[i].textContent.length : 0;
          const width = Math.min(config.render.helpers.cap(text, 320), Math.max(text.width, config.render.helpers.char(text, length) + 12));
          widths.push(width);
          if (width > longest) longest = width;
        }
        /*  */
        const shared = longest <= 220;
        for (let i = 0; i < labels.length; i++) {
          const width = shared ? longest : widths[i];
          labels[i].style.setProperty("width", width + "px", "important");
          labels[i].style.setProperty("min-width", width + "px", "important");
          labels[i].style.setProperty("max-width", width + "px", "important");
        }
        /*  */
        return longest;
      },
      "section": function (text, section, anchor, cols, rows) {
        const width = cols ? cols : 2;
        const height = rows ? rows : 3;
        /*  */
        section.style.top = anchor.style.top;
        section.style.left = anchor.style.left;
        section.style.width = (width * text.width + (width > 1 ? text.spacing + 1 : 2 * text.adjustment) + text.adjustment) + "px";
        section.style.height = (height * text.height + (height - 1) * text.spacing + text.adjustment + 1) + "px";
      },
      "metrics": function (args) {
        args.metrics.a = (args.width + args.text.width) + "px";
        args.metrics.b = (args.height + args.text.height) + "px";
        args.metrics.c = (args.width - args.text.adjustment) + "px";
        args.metrics.d = (args.height - args.text.adjustment) + "px";
        args.metrics.e = (args.text.width + args.text.adjustment) + "px";
        args.metrics.f = (args.text.height + args.text.adjustment) + "px";
        args.metrics.g = -1 * (args.text.width + args.text.spacing) + "px";
        args.metrics.h = -1 * (args.text.height + args.text.spacing) + "px";
        args.metrics.i = (args.width - args.text.spacing - args.text.width) + "px";
        args.metrics.j = -1 * (args.text.height + args.text.adjustment) + "px";
        args.metrics.k = (args.width + args.text.width + args.text.adjustment) + "px";
        args.metrics.l = (args.height + args.text.height - args.text.adjustment) + "px";
        args.metrics.m = (args.height - args.text.height * 1 - args.text.spacing) + "px";
        args.metrics.n = (args.height - args.text.height * 2 - args.text.spacing) + "px";
        args.metrics.o = (args.height - args.text.height * 3 - args.text.spacing) + "px";
        args.metrics.p = (args.height - args.text.height * 4 - args.text.spacing) + "px";
        args.metrics.q = (args.height + args.text.height * 2 - args.text.adjustment) + "px";
        args.metrics.r = (args.height + args.text.height * 2 + args.text.adjustment) + "px";
        args.metrics.s = (args.height - args.text.height * 3 - args.text.adjustment) + "px";
        args.metrics.t = (args.height + args.text.height * 3 - args.text.adjustment) + "px";
        args.metrics.u = (args.height - args.text.height * 1 - args.text.adjustment) + "px";
        args.metrics.v = (args.height - args.text.height * 2 - args.text.adjustment) + "px";
        args.metrics.w = (args.width / 2 - (args.text.width / 2) - args.text.adjustment) + "px";
        args.metrics.x = (args.width - args.text.width - args.text.spacing - args.text.adjustment) + "px";
        args.metrics.y = (args.height / 2 - (args.text.height / 2) - 2 * args.text.adjustment) + "px";
        args.metrics.z = (args.height - args.text.height - args.text.spacing - args.text.adjustment) + "px";
        args.metrics.aa = (args.height - args.text.height * 1 - args.text.spacing - args.text.adjustment) + "px";
        args.metrics.bb = (args.height - args.text.height * 2 - args.text.spacing - args.text.adjustment) + "px";
        args.metrics.cc = (args.height / 2 - (args.text.height / 2) - args.text.height - 2 * args.text.adjustment) + "px";
      }
    }
  };
})();
