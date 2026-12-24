var rulerOptions = {
  "adjust": function (e) {
    config.options.adjust = e;
  },
  "load": function () {
    app.options.send("storage", core.action.options.payload());
  },
  "theme": function (e) {
    config.options.theme = e;
    app.options.send("storage", core.action.options.payload());
  },
  "export": function () {
    const settings = core.action.options.payload();
    /*  */
    app.options.send("export", {
      "json": JSON.stringify({
        "format": 1,
        "app": "page-ruler",
        "settings": settings
      }, null, 2)
    });
  },
  "store": function (e) {
    const data = e ? e : {};
    const keys = [
      "adjust",
      "scroll",
      "linear",
      "angular",
      "colorful",
      "circular",
      "grayscale",
      "minimal",
      "percent",
      "snap",
      "rulers",
      "rem",
      "big",
      "pointers",
      "rulertool",
      "rulerinfo",
      "guides"
    ];
    /*  */
    for (let i = 0; i < keys.length; i++) {
      if (keys[i] in data) config.options[keys[i]] = data[keys[i]];
    }
    /*  */
    if (data.area === true || data.area === false) config.options.area = data.area;
    if (data.ticks === true || data.ticks === false) config.options.ticks = data.ticks;
    if (data.insets === true || data.insets === false) config.options.insets = data.insets;
    if (data.movetop === true || data.movetop === false) config.options.movetop = data.movetop;
    if (data.layout === "simple" || data.layout === "tabs") config.options.layout = data.layout;
    if (Array.isArray(data.placementorder)) config.options.placementorder = data.placementorder;
    if (data.spotlight === true || data.spotlight === false) config.options.spotlight = data.spotlight;
    if (["1px", "2px", "3px", "4px"].indexOf(data.rulerwidth) !== -1) config.options.rulerwidth = data.rulerwidth;
    if (data.rulerpanel === "placement" || data.rulerpanel === "style") config.options.rulerpanel = data.rulerpanel;
    if (["narrow", "normal", "wide", "full"].indexOf(data.pagewidth) !== -1) config.options.pagewidth = data.pagewidth;
    if (data.rulerunitcard === true || data.rulerunitcard === false) config.options.rulerunitcard = data.rulerunitcard;
    if (["px", "mm", "cm", "in", "pt", "pc"].indexOf(data.rulerunit) !== -1) config.options.rulerunit = data.rulerunit;
    if (data.rulerinfogrow === true || data.rulerinfogrow === false) config.options.rulerinfogrow = data.rulerinfogrow;
    if (data.quickplacement === true || data.quickplacement === false) config.options.quickplacement = data.quickplacement;
    if (data.rulersize === "small" || data.rulersize === "normal" || data.rulersize === "large") config.options.rulersize = data.rulersize;
    if (data.rulertheme === "auto" || data.rulertheme === "light" || data.rulertheme === "dark") config.options.rulertheme = data.rulertheme;
    if (data.rulerlines === "soft" || data.rulerlines === "medium" || data.rulerlines === "strong") config.options.rulerlines = data.rulerlines;
    if (data.ruleropacity === "soft" || data.ruleropacity === "normal" || data.ruleropacity === "solid") config.options.ruleropacity = data.ruleropacity;
    if (["system", "sans", "serif", "mono", "verdana", "tahoma", "trebuchet", "times", "palatino", "courier", "comic"].indexOf(data.rulerfont) !== -1) config.options.rulerfont = data.rulerfont;
    if (data.rulercolor === "yellow" || data.rulercolor === "blue" || data.rulercolor === "green" || data.rulercolor === "red" || data.rulercolor === "pink") config.options.rulercolor = data.rulercolor;
    if (["10px", "11px", "12px", "13px", "14px", "15px", "16px", "18px", "20px"].indexOf(data.rulerlabelsize) !== -1) config.options.rulerlabelsize = data.rulerlabelsize;
    if (["300", "400", "500", "600", "700", "800", "900"].indexOf(data.rulerlabelweight) !== -1) config.options.rulerlabelweight = data.rulerlabelweight;
    if (["default", "black", "darkgray", "gray", "brown", "red", "orange", "gold", "green", "teal", "blue", "indigo", "purple", "pink"].indexOf(data.rulerlabelcolor) !== -1) config.options.rulerlabelcolor = data.rulerlabelcolor;
    /*  */
    app.options.send("storage", core.action.options.payload());
    app.page.send("placement", core.action.options.placement(), null, null);
  },
  "style": function (e) {
    const data = e && typeof e === "object" ? e : {};
    /*  */
    if (data.area === true || data.area === false) config.options.area = data.area;
    if (data.ticks === true || data.ticks === false) config.options.ticks = data.ticks;
    if (data.rulers === true || data.rulers === false) config.options.rulers = data.rulers;
    if (data.scroll === true || data.scroll === false) config.options.scroll = data.scroll;
    if (data.guides === true || data.guides === false) config.options.guides = data.guides;
    if (data.linear === true || data.linear === false) config.options.linear = data.linear;
    if (data.insets === true || data.insets === false) config.options.insets = data.insets;
    if (data.angular === true || data.angular === false) config.options.angular = data.angular;
    if (data.minimal === true || data.minimal === false) config.options.minimal = data.minimal;
    if (data.percent === true || data.percent === false) config.options.percent = data.percent;
    if (data.colorful === true || data.colorful === false) config.options.colorful = data.colorful;
    if (data.circular === true || data.circular === false) config.options.circular = data.circular;
    if (data.grayscale === true || data.grayscale === false) config.options.grayscale = data.grayscale;
    if (data.spotlight === true || data.spotlight === false) config.options.spotlight = data.spotlight;
    if (data.rulertool === true || data.rulertool === false) config.options.rulertool = data.rulertool;
    if (data.rulerinfo === true || data.rulerinfo === false) config.options.rulerinfo = data.rulerinfo;
    if (["1px", "2px", "3px", "4px"].indexOf(data.rulerwidth) !== -1) config.options.rulerwidth = data.rulerwidth;
    if (data.rulerunitcard === true || data.rulerunitcard === false) config.options.rulerunitcard = data.rulerunitcard;
    if (["px", "mm", "cm", "in", "pt", "pc"].indexOf(data.rulerunit) !== -1) config.options.rulerunit = data.rulerunit;
    if (data.rulerinfogrow === true || data.rulerinfogrow === false) config.options.rulerinfogrow = data.rulerinfogrow;
    if (data.rulersize === "small" || data.rulersize === "normal" || data.rulersize === "large") config.options.rulersize = data.rulersize;
    if (data.rulertheme === "auto" || data.rulertheme === "light" || data.rulertheme === "dark") config.options.rulertheme = data.rulertheme;
    if (data.rulerlines === "soft" || data.rulerlines === "medium" || data.rulerlines === "strong") config.options.rulerlines = data.rulerlines;
    if (data.ruleropacity === "soft" || data.ruleropacity === "normal" || data.ruleropacity === "solid") config.options.ruleropacity = data.ruleropacity;
    if (["system", "sans", "serif", "mono", "verdana", "tahoma", "trebuchet", "times", "palatino", "courier", "comic"].indexOf(data.rulerfont) !== -1) config.options.rulerfont = data.rulerfont;
    if (data.rulercolor === "yellow" || data.rulercolor === "blue" || data.rulercolor === "green" || data.rulercolor === "red" || data.rulercolor === "pink") config.options.rulercolor = data.rulercolor;
    if (["10px", "11px", "12px", "13px", "14px", "15px", "16px", "18px", "20px"].indexOf(data.rulerlabelsize) !== -1) config.options.rulerlabelsize = data.rulerlabelsize;
    if (["300", "400", "500", "600", "700", "800", "900"].indexOf(data.rulerlabelweight) !== -1) config.options.rulerlabelweight = data.rulerlabelweight;
    if (["default", "black", "darkgray", "gray", "brown", "red", "orange", "gold", "green", "teal", "blue", "indigo", "purple", "pink"].indexOf(data.rulerlabelcolor) !== -1) config.options.rulerlabelcolor = data.rulerlabelcolor;
    /*  */
    app.page.send("placement", core.action.options.placement(), null, null);
    app.options.send("storage", core.action.options.payload());
  },
  "reset": function () {
    app.storage.clear(function () {
      const states = Object.keys(config.addon.state);
      for (let i = 0; i < states.length; i++) {
        if (config.addon.state[states[i]] !== "ON") continue;
        const tabId = Number(states[i]);
        app.page.send("rulermode", {"state": "OFF"}, tabId, null);
        app.button.icon(tabId, "OFF");
        app.button.badge.text(tabId, '');
      }
      /*  */
      config.addon.injected = {};
      config.addon.state = {};
      core.state.save();
      /*  */
      const timers = Object.keys(config.addon.timers);
      for (let i = 0; i < timers.length; i++) {
        clearTimeout(config.addon.timers[timers[i]]);
        delete config.addon.timers[timers[i]];
      }
      /*  */
      app.page.send("placement", core.action.options.placement(), null, null);
      app.options.send("storage", core.action.options.payload());
      app.options.send("reset", {"ok": true});
    });
  },
  "placement": function () {
    return {
      "rem": config.options.rem,
      "snap": config.options.snap,
      "area": config.options.area,
      "ticks": config.options.ticks,
      "adjust": config.options.adjust,
      "scroll": config.options.scroll,
      "linear": config.options.linear,
      "insets": config.options.insets,
      "rulers": config.options.rulers,
      "guides": config.options.guides,
      "angular": config.options.angular,
      "percent": config.options.percent,
      "minimal": config.options.minimal,
      "colorful": config.options.colorful,
      "circular": config.options.circular,
      "grayscale": config.options.grayscale,
      "rulertool": config.options.rulertool,
      "rulerinfo": config.options.rulerinfo,
      "spotlight": config.options.spotlight,
      "rulerfont": config.options.rulerfont,
      "rulersize": config.options.rulersize,
      "rulerunit": config.options.rulerunit,
      "rulertheme": config.options.rulertheme,
      "rulercolor": config.options.rulercolor,
      "rulerlines": config.options.rulerlines,
      "rulerpanel": config.options.rulerpanel,
      "rulerwidth": config.options.rulerwidth,
      "ruleropacity": config.options.ruleropacity,
      "rulerunitcard": config.options.rulerunitcard,
      "rulerinfogrow": config.options.rulerinfogrow,
      "rulerlabelsize": config.options.rulerlabelsize,
      "rulerlabelweight": config.options.rulerlabelweight,
      "rulerlabelcolor": config.options.rulerlabelcolor
    };
  },
  "payload": function () {
    return {
      "rem": config.options.rem,
      "big": config.options.big,
      "snap": config.options.snap,
      "area": config.options.area,
      "theme": config.options.theme,
      "ticks": config.options.ticks,
      "rulers": config.options.rulers,
      "adjust": config.options.adjust,
      "scroll": config.options.scroll,
      "linear": config.options.linear,
      "guides": config.options.guides,
      "insets": config.options.insets,
      "layout": config.options.layout,
      "angular": config.options.angular,
      "percent": config.options.percent,
      "minimal": config.options.minimal,
      "movetop": config.options.movetop,
      "colorful": config.options.colorful,
      "circular": config.options.circular,
      "pointers": config.options.pointers,
      "grayscale": config.options.grayscale,
      "rulertool": config.options.rulertool,
      "rulerinfo": config.options.rulerinfo,
      "spotlight": config.options.spotlight,
      "rulerfont": config.options.rulerfont,
      "rulersize": config.options.rulersize,
      "pagewidth": config.options.pagewidth,
      "rulerunit": config.options.rulerunit,
      "rulercolor": config.options.rulercolor,
      "rulertheme": config.options.rulertheme,
      "rulerlines": config.options.rulerlines,
      "rulerpanel": config.options.rulerpanel,
      "rulerwidth": config.options.rulerwidth,
      "ruleropacity": config.options.ruleropacity,
      "rulerunitcard": config.options.rulerunitcard,
      "rulerinfogrow": config.options.rulerinfogrow,
      "rulerlabelsize": config.options.rulerlabelsize,
      "rulerlabelweight": config.options.rulerlabelweight,
      "rulerlabelcolor": config.options.rulerlabelcolor,
      "placementorder": config.options.placementorder,
      "quickplacement": config.options.quickplacement
    };
  },
  "import": function (data) {
    const fail = function (error) {
      app.options.send("import", {"ok": false, "error": error});
    };
    /*  */
    if (!data || typeof data !== "object" || Array.isArray(data)) return fail("Invalid settings file.");
    if (data.app !== "page-ruler") return fail("This file was not exported by Page Ruler.");
    if (data.format !== 1) return fail("Unsupported settings file format.");
    /*  */
    const s = data.settings;
    if (!s || typeof s !== "object" || Array.isArray(s)) return fail("Settings data is missing.");
    /*  */
    const keys = [
      "adjust",
      "scroll",
      "linear",
      "angular",
      "colorful",
      "circular",
      "grayscale",
      "minimal",
      "percent",
      "spotlight",
      "ticks",
      "insets",
      "area",
      "snap",
      "rulers",
      "rem",
      "big",
      "pointers",
      "rulertool",
      "rulerinfo",
      "guides",
      "rulerinfogrow",
      "rulerunitcard"
    ];
    /*  */
    for (let i = 0; i < keys.length; i++) {
      if (s[keys[i]] === true || s[keys[i]] === false) {
        config.options[keys[i]] = s[keys[i]];
      }
    }
    /*  */
    if (s.theme === "light" || s.theme === "dark") config.options.theme = s.theme;
    if (s.movetop === true || s.movetop === false) config.options.movetop = s.movetop;
    if (s.layout === "simple" || s.layout === "tabs") config.options.layout = s.layout;
    if (Array.isArray(s.placementorder)) config.options.placementorder = s.placementorder;
    if (s.rulerpanel === "placement" || s.rulerpanel === "style") config.options.rulerpanel = s.rulerpanel;
    if (["1px", "2px", "3px", "4px"].indexOf(s.rulerwidth) !== -1) config.options.rulerwidth = s.rulerwidth;
    if (s.rulerinfogrow === true || s.rulerinfogrow === false) config.options.rulerinfogrow = s.rulerinfogrow;
    if (["narrow", "normal", "wide", "full"].indexOf(s.pagewidth) !== -1) config.options.pagewidth = s.pagewidth;
    if (["px", "mm", "cm", "in", "pt", "pc"].indexOf(s.rulerunit) !== -1) config.options.rulerunit = s.rulerunit;
    if (s.quickplacement === true || s.quickplacement === false) config.options.quickplacement = s.quickplacement;
    if (s.rulersize === "small" || s.rulersize === "normal" || s.rulersize === "large") config.options.rulersize = s.rulersize;
    if (s.rulertheme === "auto" || s.rulertheme === "light" || s.rulertheme === "dark") config.options.rulertheme = s.rulertheme;
    if (s.rulerlines === "soft" || s.rulerlines === "medium" || s.rulerlines === "strong") config.options.rulerlines = s.rulerlines;
    if (s.ruleropacity === "soft" || s.ruleropacity === "normal" || s.ruleropacity === "solid") config.options.ruleropacity = s.ruleropacity;
    if (["system", "sans", "serif", "mono", "verdana", "tahoma", "trebuchet", "times", "palatino", "courier", "comic"].indexOf(s.rulerfont) !== -1) config.options.rulerfont = s.rulerfont;
    if (s.rulercolor === "yellow" || s.rulercolor === "blue" || s.rulercolor === "green" || s.rulercolor === "red" || s.rulercolor === "pink") config.options.rulercolor = s.rulercolor;
    if (["10px", "11px", "12px", "13px", "14px", "15px", "16px", "18px", "20px"].indexOf(s.rulerlabelsize) !== -1) config.options.rulerlabelsize = s.rulerlabelsize;
    if (["300", "400", "500", "600", "700", "800", "900"].indexOf(s.rulerlabelweight) !== -1) config.options.rulerlabelweight = s.rulerlabelweight;
    if (["default", "black", "darkgray", "gray", "brown", "red", "orange", "gold", "green", "teal", "blue", "indigo", "purple", "pink"].indexOf(s.rulerlabelcolor) !== -1) config.options.rulerlabelcolor = s.rulerlabelcolor;
    /*  */
    const placements = [
      "colorful",
      "grayscale",
      "circular",
      "linear",
      "angular",
      "minimal",
      "guides",
      "percent",
      "spotlight",
      "ticks",
      "insets",
      "area"
    ];
    /*  */
    let selected = "grayscale";
    for (let i = 0; i < placements.length; i++) {
      if (s[placements[i]] === true) {
        selected = placements[i];
        break;
      }
    }
    /*  */
    for (let i = 0; i < placements.length; i++) {
      config.options[placements[i]] = placements[i] === selected;
    }
    /*  */
    app.page.send("placement", core.action.options.placement(), null, null);
    app.options.send("storage", core.action.options.payload());
    app.options.send("import", {"ok": true});
  }
};
