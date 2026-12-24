if (!background) {
  var background = (function () {
    let tmp = {};
    /*  */
    chrome.runtime.onMessage.addListener(function (request, sender, callback) {
      if (request && request.path === "background-to-page" && request.method === "probe") {
        callback({"ok": true});
        return;
      }
      /*  */
      for (let id in tmp) {
        if (tmp[id] && (typeof tmp[id] === "function")) {
          if (request.path === "background-to-page") {
            if (request.method === id) {
              tmp[id](request.data);
            }
          }
        }
      }
    });
    /*  */
    return {
      "receive": function (id, callback) {
        tmp[id] = callback;
      },
      "send": function (id, data) {
        chrome.runtime.sendMessage({
          "method": id, 
          "data": data,
          "path": "page-to-background"
        }, function () {
          return chrome.runtime.lastError;
        });
      }
    }
  })();

  const firefox = /Firefox\//.test(navigator.userAgent);
  const labelSizeDefault = firefox ? "13px" : "14px";
  const labelWeightDefault = "400";
  /*  */
  var config = {
    "page": {},
    "ruler": {},
    "loaded": {},
    "options": {
      "snap": true,
      "rem": false,
      "area": false,
      "ticks": false,
      "rulers": false,
      "adjust": true,
      "insets": false,
      "scroll": false,
      "linear": false,
      "guides": false,
      "minimal": false,
      "percent": false,
      "angular": false,
      "rulertool": true,
      "rulerinfo": true,
      "colorful": false,
      "circular": false,
      "grayscale": true,
      "rulerunit": "px",
      "spotlight": false,
      "rulerwidth": "2px",
      "rulertheme": "auto",
      "rulerlines": "soft",
      "rulersize": "normal",
      "rulerinfogrow": true,
      "rulerunitcard": true,
      "rulerfont": "system",
      "rulercolor": "yellow",
      "ruleropacity": "normal",
      "rulerpanel": "placement",
      "rulerlabelsize": labelSizeDefault,
      "rulerlabelweight": labelWeightDefault,
      "rulerlabelcolor": "default"
    },
    "action": {
      "rulermode": function (e) {
        config.ruler[e.state === "ON" ? "show" : "hide"]();
      },
      "placement": function (e) {
        config.options.adjust = e.adjust;
        config.options.scroll = e.scroll;
        config.options.linear = e.linear;
        config.options.angular = e.angular;
        config.options.colorful = e.colorful;
        config.options.circular = e.circular;
        config.options.area = e.area === true;
        config.options.grayscale = e.grayscale;
        config.options.ticks = e.ticks === true;
        config.options.insets = e.insets === true;
        config.options.guides = e.guides === true;
        config.options.minimal = e.minimal === true;
        config.options.percent = e.percent === true;
        config.options.spotlight = e.spotlight === true;
        config.options.rem = e.rem !== undefined ? e.rem : false;
        config.options.rulerunitcard = e.rulerunitcard !== false;
        config.options.rulerinfogrow = e.rulerinfogrow !== false;
        config.options.snap = e.snap !== undefined ? e.snap : true;
        config.options.rulers = e.rulers !== undefined ? e.rulers : false;
        config.options.rulertool = e.rulertool !== undefined ? e.rulertool : true;
        config.options.rulerinfo = e.rulerinfo !== undefined ? e.rulerinfo : true;
        config.options.rulerpanel = e.rulerpanel === "style" ? "style" : "placement";
        config.options.rulersize = e.rulersize === "small" || e.rulersize === "large" ? e.rulersize : "normal";
        config.options.rulertheme = e.rulertheme === "light" || e.rulertheme === "dark" ? e.rulertheme : "auto";
        config.options.rulerlines = e.rulerlines === "medium" || e.rulerlines === "strong" ? e.rulerlines : "soft";
        config.options.rulerwidth = ["1px", "2px", "3px", "4px"].indexOf(e.rulerwidth) !== -1 ? e.rulerwidth : "2px";
        config.options.rulerunit = ["px", "mm", "cm", "in", "pt", "pc"].indexOf(e.rulerunit) !== -1 ? e.rulerunit : "px";
        config.options.ruleropacity = e.ruleropacity === "soft" || e.ruleropacity === "solid" ? e.ruleropacity : "normal";
        config.options.rulerfont = ["system", "sans", "serif", "mono", "verdana", "tahoma", "trebuchet", "times", "palatino", "courier", "comic"].indexOf(e.rulerfont) !== -1 ? e.rulerfont : "system";
        config.options.rulercolor = ["yellow", "blue", "green", "red", "pink"].indexOf(e.rulercolor) !== -1 ? e.rulercolor : "yellow";
        config.options.rulerlabelsize = ["10px", "11px", "12px", "13px", "14px", "15px", "16px", "18px", "20px"].indexOf(e.rulerlabelsize) !== -1 ? e.rulerlabelsize : labelSizeDefault;
        config.options.rulerlabelweight = ["300", "400", "500", "600", "700", "800", "900"].indexOf(e.rulerlabelweight) !== -1 ? e.rulerlabelweight : labelWeightDefault;
        config.options.rulerlabelcolor = ["default", "black", "darkgray", "gray", "brown", "red", "orange", "gold", "green", "teal", "blue", "indigo", "purple", "pink"].indexOf(e.rulerlabelcolor) !== -1 ? e.rulerlabelcolor : "default";
        /*  */
        config.ruler.rulers.apply();
        config.ruler.rem.apply();
        config.ruler.tools.sync();
        config.ruler.tools.redraw();
        /*  */
        if (!config.options.snap) {
          config.ruler.snap.hide();
          config.ruler.info.refresh();
        }
      },
      "themecheck": function () {
        if (config.ruler.themeTimer) return;
        /*  */
        config.ruler.themeTimer = setTimeout(function () {
          config.ruler.themeTimer = null;
          if (document.documentElement.getAttribute("rulermode") === null) return;
          config.ruler.rulers.theme();
          config.ruler.tools.theme();
        }, 150);
      },
      "scroll": function () {
        if (config.ruler.cursor.x !== null) {
          config.ruler.input.queue({
            "altKey": false, 
            "type": "mousemove",
            "clientX": config.ruler.cursor.x, 
            "clientY": config.ruler.cursor.y
          });
        }
        /*  */
        config.action.themecheck();
        if (!config.options.scroll) return;
        /*  */
        config.ruler.input.position();
      }
    }
  };
  /*  */
  background.receive("rulermode", config.action.rulermode);
  background.receive("placement", config.action.placement);
}
