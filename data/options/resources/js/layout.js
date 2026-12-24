(function () {
  if (config.loaded.layout) return;
  /*  */
  config.loaded.layout = true;
  /*  */
  config.pagewidth = function (value) {
    const width = ["narrow", "wide", "full"].indexOf(value) !== -1 ? value : "normal";
    document.documentElement.setAttribute("pagewidth", width);
    localStorage.setItem("pagewidth", width);
  };
  /*  */
  config.layout = function () {
    const next = document.documentElement.getAttribute("layout") === "tabs" ? "simple" : "tabs";
    config.layoutset(next);
    background.send("store", config.read({"layout": next}));
  };
  /*  */
  config.guardsection = function (section) {
    if (!section) return;
    section.addEventListener("toggle", function () {
      if (!section.open && document.documentElement.getAttribute("layout") === "tabs") section.open = true;
    });
  };
  /*  */
  config.tabs = function (name) {
    const list = ["settings", "placement", "ruler", "help"];
    const active = list.indexOf(name) !== -1 ? name : "placement";
    /*  */
    localStorage.setItem("activetab", active);
    /*  */
    list.forEach(function (id) {
      const tab = document.getElementById("tab-" + id);
      const panel = document.getElementById("panel-" + id);
      /*  */
      if (tab) {
        tab.className = id === active ? "active" : '';
        tab.setAttribute("aria-selected", id === active ? "true" : "false");
      }
      /*  */
      if (panel) panel.className = id === active ? "panels active" : "panels";
    });
    /*  */
    if (config.topupdate) config.topupdate();
  };
  /*  */
  config.layoutset = function (value) {
    document.documentElement.setAttribute("layout", value);
    localStorage.setItem("layout", value);
    /*  */
    const button = document.getElementById("style");
    if (button) {
      button.title = value === "tabs" ? "Layout: tabs (click for the simple page)" : "Layout: simple page (click for tabs)";
      button.setAttribute("aria-label", button.title);
    }
    /*  */
    ["settings", "placement", "ruler", "help"].forEach(function (id) {
      const section = document.getElementById("section-" + id);
      if (section && value === "tabs") section.open = true;
    });
    /*  */
    config.tabs(localStorage.getItem("activetab"));
  };
  /*  */
  config.cached = function () {
    /*
      paint hints only: the source of truth stays in chrome.storage, this just
      avoids a light flash before the first storage push arrives
    */
    const theme = localStorage.getItem("theme");
    const layout = localStorage.getItem("layout");
    const movetop = localStorage.getItem("movetop");
    const pointers = localStorage.getItem("pointers");
    const pagewidth = localStorage.getItem("pagewidth");
    const quickplacement = localStorage.getItem("quickplacement");
    /*  */
    if (theme === "dark" || theme === "light") document.documentElement.setAttribute("theme", theme);
    if (pointers === "on" || pointers === "off") document.documentElement.setAttribute("pointers", pointers);
    /*  */
    if (quickplacement === "off") document.documentElement.setAttribute("quickplacement", "off");
    else document.documentElement.setAttribute("quickplacement", "on");
    /*  */
    if (movetop === "off") document.documentElement.setAttribute("movetop", "off");
    else document.documentElement.setAttribute("movetop", "on");
    /*  */
    if (layout === "simple") document.documentElement.setAttribute("layout", "simple");
    else document.documentElement.setAttribute("layout", "tabs");
    /*  */
    config.pagewidth(pagewidth);
  };
})();
