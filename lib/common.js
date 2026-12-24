var core = {
  "state": rulerState,
  "start": function () {
    core.load();
  },
  "install": function () {
    core.load();
  },
  "action": {
    "tab": rulerPage.tab,
    "page": rulerPage.page,
    "options": rulerOptions,
    "button": rulerPage.button,
    "storage": function (changes, namespace) {
      /*  */
    }
  },
  "load": function () {
    core.state.restore(function () {
      app.tab.query.active(function (tab) {
        if (tab) {
          app.button.icon(tab.id, config.addon.state[tab.id] !== undefined ? config.addon.state[tab.id] : "OFF");
        }
      });
    });
  }
};

app.button.on.clicked(core.action.button);

app.tab.on.updated(core.action.tab.updated);
app.tab.on.removed(core.action.tab.removed);

app.page.receive("button", core.action.page.button);
app.page.receive("style", core.action.options.style);
app.page.receive("escape", core.action.page.escape);

app.options.receive("load", core.action.options.load);
app.options.receive("reset", core.action.options.reset);
app.options.receive("store", core.action.options.store);
app.options.receive("theme", core.action.options.theme);
app.options.receive("adjust", core.action.options.adjust);
app.options.receive("export", core.action.options.export);
app.options.receive("import", core.action.options.import);
app.options.receive("support", function () {app.tab.open(app.homepage())});
app.options.receive("donation", function () {app.tab.open(app.homepage() + "?reason=support")});

app.on.startup(core.start);
app.on.installed(core.install);
app.on.storage(core.action.storage);
