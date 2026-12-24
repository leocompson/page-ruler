var config = {};

config.addon = {
  "state": {},
  "timers": {},
  "injected": {}
};

config.welcome = {
  set lastupdate (val) {app.storage.write("lastupdate", val)},
  get lastupdate () {return app.storage.read("lastupdate") !== undefined ? app.storage.read("lastupdate") : 0}
};

config.labeldefaults = function () {
  const firefox = typeof navigator !== "undefined" && /Firefox\//.test(navigator.userAgent);
  return {"size": firefox ? "13px" : "14px", "weight": "400"};
};

config.placementorder = function (list) {
  const base = ["grayscale", "colorful", "circular", "linear", "angular", "minimal", "guides", "percent", "spotlight", "ticks", "insets", "area"];
  const order = [];
  /*  */
  if (Array.isArray(list)) {
    for (let i = 0; i < list.length; i++) {
      if (base.indexOf(list[i]) !== -1 && order.indexOf(list[i]) === -1) order.push(list[i]);
    }
  }
  /*  */
  for (let i = 0; i < base.length; i++) {
    if (order.indexOf(base[i]) === -1) order.push(base[i]);
  }
  /*  */
  return order;
};

config.options = {
  set rem (val) {app.storage.write("rem", val)},
  set big (val) {app.storage.write("big", val)},
  set area (val) {app.storage.write("area", val)},
  set snap (val) {app.storage.write("snap", val)},
  set theme (val) {app.storage.write("theme", val)},
  set ticks (val) {app.storage.write("ticks", val)},
  set rulers (val) {app.storage.write("rulers", val)},
  set guides (val) {app.storage.write("guides", val)},
  set adjust (val) {app.storage.write("adjust", val)},
  set scroll (val) {app.storage.write("scroll", val)},
  set layout (val) {app.storage.write("layout", val)},
  set linear (val) {app.storage.write("linear", val)},
  set insets (val) {app.storage.write("insets", val)},
  set angular (val) {app.storage.write("angular", val)},
  set minimal (val) {app.storage.write("minimal", val)},
  set percent (val) {app.storage.write("percent", val)},
  set movetop (val) {app.storage.write("movetop", val)},
  set pointers (val) {app.storage.write("pointers", val)},
  set colorful (val) {app.storage.write("colorful", val)},
  set circular (val) {app.storage.write("circular", val)},
  set grayscale (val) {app.storage.write("grayscale", val)},
  set rulerfont (val) {app.storage.write("rulerfont", val)},
  set rulersize (val) {app.storage.write("rulersize", val)},
  set rulerlabelsize (val) {app.storage.write("rulerlabelsize", val)},
  set rulerlabelweight (val) {app.storage.write("rulerlabelweight", val)},
  set rulerlabelcolor (val) {app.storage.write("rulerlabelcolor", val)},
  set rulertool (val) {app.storage.write("rulertool", val)},
  set rulerinfo (val) {app.storage.write("rulerinfo", val)},
  set pagewidth (val) {app.storage.write("pagewidth", val)},
  set spotlight (val) {app.storage.write("spotlight", val)},
  set rulerunit (val) {app.storage.write("rulerunit", val)},
  set rulercolor (val) {app.storage.write("rulercolor", val)},
  set rulerlines (val) {app.storage.write("rulerlines", val)},
  set rulertheme (val) {app.storage.write("rulertheme", val)},
  set rulerpanel (val) {app.storage.write("rulerpanel", val)},
  set rulerwidth (val) {app.storage.write("rulerwidth", val)},
  set ruleropacity (val) {app.storage.write("ruleropacity", val)},
  set rulerunitcard (val) {app.storage.write("rulerunitcard", val)},
  set rulerinfogrow (val) {app.storage.write("rulerinfogrow", val)},
  set quickplacement (val) {app.storage.write("quickplacement", val)},
  set placementorder (val) {app.storage.write("placementorder", config.placementorder(val))},
  //
  get placementorder () {return config.placementorder(app.storage.read("placementorder"))},
  get big () {return app.storage.read("big") !== undefined ? app.storage.read("big") : true},
  get rem () {return app.storage.read("rem") !== undefined ? app.storage.read("rem") : false},
  get snap () {return app.storage.read("snap") !== undefined ? app.storage.read("snap") : true},
  get rulerpanel () {return app.storage.read("rulerpanel") === "style" ? "style" : "placement"},
  get area () {return app.storage.read("area") !== undefined ? app.storage.read("area") : false},
  get ticks () {return app.storage.read("ticks") !== undefined ? app.storage.read("ticks") : false},
  get theme () {return app.storage.read("theme") !== undefined ? app.storage.read("theme") : "light"},
  get adjust () {return app.storage.read("adjust") !== undefined ? app.storage.read("adjust") : true},
  get rulers () {return app.storage.read("rulers") !== undefined ? app.storage.read("rulers") : false},
  get scroll () {return app.storage.read("scroll") !== undefined ? app.storage.read("scroll") : false},
  get linear () {return app.storage.read("linear") !== undefined ? app.storage.read("linear") : false},
  get guides () {return app.storage.read("guides") !== undefined ? app.storage.read("guides") : false},
  get insets () {return app.storage.read("insets") !== undefined ? app.storage.read("insets") : false},
  get layout () {return app.storage.read("layout") !== undefined ? app.storage.read("layout") : "tabs"},
  get movetop () {return app.storage.read("movetop") !== undefined ? app.storage.read("movetop") : true},
  get minimal () {return app.storage.read("minimal") !== undefined ? app.storage.read("minimal") : false},
  get percent () {return app.storage.read("percent") !== undefined ? app.storage.read("percent") : false},
  get angular () {return app.storage.read("angular") !== undefined ? app.storage.read("angular") : false},
  get pointers () {return app.storage.read("pointers") !== undefined ? app.storage.read("pointers") : true},
  get circular () {return app.storage.read("circular") !== undefined ? app.storage.read("circular") : false},
  get colorful () {return app.storage.read("colorful") !== undefined ? app.storage.read("colorful") : false},
  get rulerunit () {return app.storage.read("rulerunit") !== undefined ? app.storage.read("rulerunit") : "px"},
  get grayscale () {return app.storage.read("grayscale") !== undefined ? app.storage.read("grayscale") : true},
  get rulertool () {return app.storage.read("rulertool") !== undefined ? app.storage.read("rulertool") : true},
  get rulerinfo () {return app.storage.read("rulerinfo") !== undefined ? app.storage.read("rulerinfo") : true},
  get spotlight () {return app.storage.read("spotlight") !== undefined ? app.storage.read("spotlight") : false},
  get rulerfont () {return app.storage.read("rulerfont") !== undefined ? app.storage.read("rulerfont") : "system"},
  get rulersize () {return app.storage.read("rulersize") !== undefined ? app.storage.read("rulersize") : "normal"},
  get rulerlabelsize () {return app.storage.read("rulerlabelsize") !== undefined ? app.storage.read("rulerlabelsize") : config.labeldefaults().size},
  get rulerlabelweight () {return app.storage.read("rulerlabelweight") !== undefined ? app.storage.read("rulerlabelweight") : config.labeldefaults().weight},
  get rulerlabelcolor () {return app.storage.read("rulerlabelcolor") !== undefined ? app.storage.read("rulerlabelcolor") : "default"},
  get rulerwidth () {return app.storage.read("rulerwidth") !== undefined ? app.storage.read("rulerwidth") : "2px"},
  get rulertheme () {return app.storage.read("rulertheme") !== undefined ? app.storage.read("rulertheme") : "auto"},
  get rulerlines () {return app.storage.read("rulerlines") !== undefined ? app.storage.read("rulerlines") : "soft"},
  get rulercolor () {return app.storage.read("rulercolor") !== undefined ? app.storage.read("rulercolor") : "yellow"},
  get rulerunitcard () {return app.storage.read("rulerunitcard") !== undefined ? app.storage.read("rulerunitcard") : true},
  get rulerinfogrow () {return app.storage.read("rulerinfogrow") !== undefined ? app.storage.read("rulerinfogrow") : true},
  get ruleropacity () {return app.storage.read("ruleropacity") !== undefined ? app.storage.read("ruleropacity") : "normal"},
  get quickplacement () {return app.storage.read("quickplacement") !== undefined ? app.storage.read("quickplacement") : true},
  get pagewidth () {return ["narrow", "wide", "full"].indexOf(app.storage.read("pagewidth")) !== -1 ? app.storage.read("pagewidth") : "normal"}
};
