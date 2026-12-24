(function () {
  if (typeof config === "undefined" || config.loaded.page) return;
  /*  */
  config.loaded.page = true;
  /*  */
  config.page = {
    "is": {
      "_mediaDark": window.matchMedia("(prefers-color-scheme: dark)"),
      "target": function (x, y) {
        try {
          const stack = document.elementsFromPoint(x, y);
          /*  */
          for (let i = 0; i < stack.length; i++) {
            if (stack[i] && !config.ruler.owns(stack[i])) return stack[i];
          }
          /*  */
          return null;
        } catch (e) {
          return null;
        }
      },
      "dark": function (x, y) {
        try {
          let tmp = config.page.is.target(x, y);
          /*  */
          for (let i = 0; tmp && i < 10; i++, tmp = tmp.parentElement) {
            const style = window.getComputedStyle(tmp);
            const color = style.backgroundColor;
            /*  */
            if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") {
              return config.page.is._dark(color);
            }
            /*  */
            if (style.backgroundImage && style.backgroundImage !== "none") {
              return config.page.is._dark(null);
            }
          }
          /*  */
          return config.page.is._dark(null);
        } catch (e) {
          return config.page.is._dark(null);
        }
      },
      "_dark": function (e) {
        try {
          if (e && typeof e === "string") {
            const values = e.match(/\d+/g);
            /*  */
            if (values && values.length >= 3) {
              const [r, g, b] = values.map(Number);
              const brightness = (r * 299 + g * 587 + b * 114) / 1000;
              return brightness < 128;
            }
          }
          /*  */
          return config.page.is._mediaDark.matches;
        } catch (e) {
          return config.page.is._mediaDark.matches;
        }
      }
    }
  };
})();
