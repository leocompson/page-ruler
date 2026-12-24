var rulerState = {
  "restore": function (callback) {
    app.session.load(function () {
      const state = app.session.read("addon.state");
      /*
        in-memory entries are newer than the stored map, so they win the merge
      */
      if (state && typeof state === "object") config.addon.state = Object.assign(state, config.addon.state);
      if (callback) callback();
    });
  },
  "save": function () {
    app.session.write("addon.state", config.addon.state);
  }
};
