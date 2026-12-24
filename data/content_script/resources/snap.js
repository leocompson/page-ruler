(function () {
  if (typeof config === "undefined" || config.loaded.snap) return;
  /*  */
  config.loaded.snap = true;
  /*  */
  config.ruler.snap = {
    "box": null,
    "build": function () {
      config.ruler.snap.box = document.createElement("div");
      config.ruler.snap.box.className = "rulermode-snap";
      document.body.appendChild(config.ruler.snap.box);
    },
    "hide": function () {
      if (config.ruler.snap.box) config.ruler.snap.box.style.display = "none";
      /*  */
      config.ruler.snapped.rect = null;
      config.ruler.snapped.element = null;
    },
    "remove": function () {
      if (config.ruler.snap.box) config.ruler.snap.box.remove();
      /*  */
      config.ruler.snap.box = null;
      config.ruler.snapped.rect = null;
      config.ruler.snapped.element = null;
    },
    "show": function (element, rect) {
      if (!config.ruler.snap.box) return;
      /*  */
      config.ruler.snapped.rect = rect;
      config.ruler.snapped.element = element;
      /*  */
      config.ruler.snap.box.style.display = "block";
      config.ruler.snap.box.style.top = rect.top + "px";
      config.ruler.snap.box.style.left = rect.left + "px";
      config.ruler.snap.box.style.width = rect.width + "px";
      config.ruler.snap.box.style.height = rect.height + "px";
    }
  };
})();
