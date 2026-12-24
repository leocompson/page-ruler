(function () {
  if (config.loaded.settings) return;
  /*  */
  config.loaded.settings = true;
  /*  */
  const firefox = /Firefox\//.test(navigator.userAgent);
  const labelSizeDefault = firefox ? "13px" : "14px";
  const labelWeightDefault = "400";
  /*  */
  config.theme = function () {
    const next = document.documentElement.getAttribute("theme") === "dark" ? "light" : "dark";
    config.themeapply(next);
    background.send("theme", next);
  };
  /*  */
  config.themechange = function (e) {
    const value = e.target.checked ? "dark" : "light";
    config.themeapply(value);
    background.send("theme", value);
  };
  /*  */
  config.themeapply = function (value) {
    const next = value === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("theme", next);
    localStorage.setItem("theme", next);
    if (config.elements.darktheme) config.elements.darktheme.checked = next === "dark";
  };
  /*  */
  config.reachable = function (cells) {
    /*
      table cells are buttons for the mouse: keyboard focus and Enter/Space click handling give them the same reach
    */
    cells.forEach(function (cell) {
      cell.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          cell.click();
        }
      });
    });
  };
  /*  */
  config.read = function (overrides) {
    const layout = document.documentElement.getAttribute("layout");
    /*  */
    const data = {
      "rem": config.elements.rem.checked,
      "big": config.elements.big.checked,
      "snap": config.elements.snap.checked,
      "area": config.elements.area.checked,
      "placementorder": config.orderread(),
      "ticks": config.elements.ticks.checked,
      "adjust": config.elements.adjust.checked,
      "rulers": config.elements.rulers.checked,
      "scroll": config.elements.scroll.checked,
      "linear": config.elements.linear.checked,
      "guides": config.elements.guides.checked,
      "insets": config.elements.insets.checked,
      "minimal": config.elements.minimal.checked,
      "percent": config.elements.percent.checked,
      "angular": config.elements.angular.checked,
      "movetop": config.elements.movetop.checked,
      "colorful": config.elements.colorful.checked,
      "circular": config.elements.circular.checked,
      "pointers": config.elements.pointers.checked,
      "pagewidth": config.elements.pagewidth.value,
      "rulersize": config.elements.rulersize.value,
      "rulerfont": config.elements.rulerfont.value,
      "rulerunit": config.elements.rulerunit.value,
      "spotlight": config.elements.spotlight.checked,
      "grayscale": config.elements.grayscale.checked,
      "rulertheme": config.elements.rulertheme.value,
      "rulercolor": config.elements.rulercolor.value,
      "rulerlines": config.elements.rulerlines.value,
      "rulerwidth": config.elements.rulerwidth.value,
      "rulerpanel": config.elements.rulerpanel.value,
      "rulertool": config.elements.rulertool.checked,
      "rulerinfo": config.elements.rulerinfo.checked,
      "layout": layout === "simple" ? "simple" : "tabs",
      "ruleropacity": config.elements.ruleropacity.value,
      "rulerlabelsize": config.elements.rulerlabelsize.value,
      "rulerunitcard": config.elements.rulerunitcard.checked,
      "rulerinfogrow": config.elements.rulerinfogrow.checked,
      "quickplacement": config.elements.quickplacement.checked,
      "rulerlabelcolor": config.elements.rulerlabelcolor.value,
      "rulerlabelweight": config.elements.rulerlabelweight.value
    };
    /*  */
    return Object.assign(data, overrides ? overrides : {});
  };
  /*  */
  config.render = function (e) {
    if (!config.elements.adjust) return;
    /*  */
    const theme = e.theme !== undefined ? e.theme : "light";
    const layout = e.layout !== undefined ? e.layout : "tabs";
    const pagewidth = ["narrow", "wide", "full"].indexOf(e.pagewidth) !== -1 ? e.pagewidth : "normal";
    /*  */
    config.elements.rem.checked = e.rem;
    config.elements.big.checked = e.big;
    config.elements.snap.checked = e.snap;
    config.elements.rulers.checked = e.rulers;
    config.elements.adjust.checked = e.adjust;
    config.elements.scroll.checked = e.scroll;
    config.elements.linear.checked = e.linear;
    config.elements.angular.checked = e.angular;
    config.elements.colorful.checked = e.colorful;
    config.elements.circular.checked = e.circular;
    config.elements.pointers.checked = e.pointers;
    config.elements.area.checked = e.area === true;
    config.elements.grayscale.checked = e.grayscale;
    config.elements.ticks.checked = e.ticks === true;
    config.elements.guides.checked = e.guides === true;
    config.elements.insets.checked = e.insets === true;
    config.elements.minimal.checked = e.minimal === true;
    config.elements.percent.checked = e.percent === true;
    config.elements.spotlight.checked = e.spotlight === true;
    config.elements.rulertool.checked = e.rulertool !== false;
    config.elements.rulerinfo.checked = e.rulerinfo !== false;
    config.elements.rulerinfogrow.checked = e.rulerinfogrow !== false;
    config.elements.rulerunitcard.checked = e.rulerunitcard !== false;
    config.elements.metrics.className = e.big ? "metrics big" : "metrics";
    config.elements.rulerpanel.value = e.rulerpanel === "style" ? "style" : "placement";
    config.elements.rulersize.value = e.rulersize === "small" || e.rulersize === "large" ? e.rulersize : "normal";
    config.elements.rulertheme.value = e.rulertheme === "light" || e.rulertheme === "dark" ? e.rulertheme : "auto";
    config.elements.rulerlines.value = e.rulerlines === "medium" || e.rulerlines === "strong" ? e.rulerlines : "soft";
    config.elements.rulerwidth.value = ["1px", "2px", "3px", "4px"].indexOf(e.rulerwidth) !== -1 ? e.rulerwidth : "2px";
    config.elements.rulerunit.value = ["px", "mm", "cm", "in", "pt", "pc"].indexOf(e.rulerunit) !== -1 ? e.rulerunit : "px";
    config.elements.ruleropacity.value = e.ruleropacity === "soft" || e.ruleropacity === "solid" ? e.ruleropacity : "normal";
    config.elements.rulercolor.value = ["yellow", "blue", "green", "red", "pink"].indexOf(e.rulercolor) !== -1 ? e.rulercolor : "yellow";
    config.elements.rulerlabelweight.value = ["300", "400", "500", "600", "700", "800", "900"].indexOf(e.rulerlabelweight) !== -1 ? e.rulerlabelweight : labelWeightDefault;
    config.elements.rulerlabelsize.value = ["10px", "11px", "12px", "13px", "14px", "15px", "16px", "18px", "20px"].indexOf(e.rulerlabelsize) !== -1 ? e.rulerlabelsize : labelSizeDefault;
    config.elements.rulerfont.value = ["system", "sans", "serif", "mono", "verdana", "tahoma", "trebuchet", "times", "palatino", "courier", "comic"].indexOf(e.rulerfont) !== -1 ? e.rulerfont : "system";
    config.elements.rulerlabelcolor.value = ["default", "black", "darkgray", "gray", "brown", "red", "orange", "gold", "green", "teal", "blue", "indigo", "purple", "pink"].indexOf(e.rulerlabelcolor) !== -1 ? e.rulerlabelcolor : "default";
    /*  */
    config.themeapply(theme);
    config.layoutset(layout);
    config.pagewidth(pagewidth);
    config.elements.pagewidth.value = pagewidth;
    /*  */
    const quickplacement = e.quickplacement !== false;
    config.elements.quickplacement.checked = quickplacement;
    document.documentElement.setAttribute("quickplacement", quickplacement ? "on" : "off");
    localStorage.setItem("quickplacement", quickplacement ? "on" : "off");
    /*  */
    const movetop = e.movetop !== false;
    config.elements.movetop.checked = movetop;
    document.documentElement.setAttribute("movetop", movetop ? "on" : "off");
    localStorage.setItem("movetop", movetop ? "on" : "off");
    /*  */
    config.orderapply(e.placementorder);
    /*  */
    const quick = document.querySelectorAll(".quick-btn");
    for (let i = 0; i < quick.length; i++) {
      const id = quick[i].getAttribute("data-placement");
      const on = config.elements[id] && config.elements[id].checked;
      quick[i].className = on ? "quick-btn active" : "quick-btn";
      quick[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    /*  */
    document.documentElement.setAttribute("pointers", e.pointers ? "on" : "off");
    /*  */
    localStorage.setItem("pointers", e.pointers ? "on" : "off");
  };
})();
