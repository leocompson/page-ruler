var rulerPage = {
  "alive": function (tabId, callback) {
    chrome.tabs.sendMessage(tabId, {"path": "background-to-page", "method": "probe"}, function () {
      callback(!chrome.runtime.lastError);
    });
  },
  "button": function (e) {
    const tab = e && e.id !== undefined ? e : null;
    if (!tab) return;
    /*  */
    core.state.restore(function () {
      const state = config.addon.state[tab.id] !== undefined ? config.addon.state[tab.id] : "OFF";
      config.addon.state[tab.id] = state === "ON" ? "OFF" : "ON";
      core.state.save();
      core.action.page.ruler(tab);
    });
  },
  "tab": {
    "removed": function (tabId) {
      core.state.restore(function () {
        delete config.addon.state[tabId];
        delete config.addon.injected[tabId];
        /*  */
        if (config.addon.timers[tabId]) {
          clearTimeout(config.addon.timers[tabId]);
          delete config.addon.timers[tabId];
        }
        /*  */
        core.state.save();
      });
    },
    "updated": function (info, tab) {
      if (!tab || !info) return;
      /*
        same-document navigations (hash / pushState) also report loading and
        complete; only a finished load without a live content script is a real
        document change
      */
      if (info.status !== "complete") return;
      /*  */
      core.state.restore(function () {
        const active = config.addon.state[tab.id] === "ON" || config.addon.injected[tab.id] !== undefined;
        if (!active) {
          app.button.icon(tab.id, "OFF");
          app.button.badge.text(tab.id, '');
          return;
        }
        /*  */
        rulerPage.alive(tab.id, function (alive) {
          if (alive) return;
          /*  */
          delete config.addon.state[tab.id];
          delete config.addon.injected[tab.id];
          /*  */
          if (config.addon.timers[tab.id]) {
            clearTimeout(config.addon.timers[tab.id]);
            delete config.addon.timers[tab.id];
          }
          /*  */
          core.state.save();
          app.button.icon(tab.id, "OFF");
          app.button.badge.text(tab.id, '');
        });
      });
    }
  },
  "inject": function (tab) {
    app.tab.inject.js({
      "target": {
        "tabId": tab.id
      }, 
      "files": [
        "/data/content_script/inject.js",
        "/data/content_script/resources/page.js",
        "/data/content_script/resources/ruler.js",
        "/data/content_script/resources/units.js",
        "/data/content_script/resources/snap.js",
        "/data/content_script/resources/rulers.js",
        "/data/content_script/resources/tools.js",
        "/data/content_script/resources/input.js",
        "/data/content_script/resources/measure.js",
        "/data/content_script/resources/render/helpers.js",
        "/data/content_script/resources/render/grayscale.js",
        "/data/content_script/resources/render/colorful.js",
        "/data/content_script/resources/render/circular.js",
        "/data/content_script/resources/render/linear.js",
        "/data/content_script/resources/render/angular.js",
        "/data/content_script/resources/render/minimal.js",
        "/data/content_script/resources/render/guides.js",
        "/data/content_script/resources/render/percent.js",
        "/data/content_script/resources/render/spotlight.js",
        "/data/content_script/resources/render/ticks.js",
        "/data/content_script/resources/render/insets.js",
        "/data/content_script/resources/render/area.js"
      ]
    }, function () {
      if (app.error()) {
        config.addon.state[tab.id] = "OFF";
        delete config.addon.injected[tab.id];
        core.state.save();
        /*  */
        app.button.icon(tab.id, "OFF");
        app.button.badge.color("#8a8a8a");
        app.button.badge.text(tab.id, "!");
        return;
      }
      /*  */
      app.tab.inject.css({
        "target": {
          "tabId": tab.id
        }, "files": [
          "/data/content_script/inject.css",
          "/data/content_script/resources/rulers.css",
          "/data/content_script/resources/tools.css",
          "/data/content_script/resources/snap.css"
        ]
      }, function () {
        if (app.error()) {
          config.addon.state[tab.id] = "OFF";
          delete config.addon.injected[tab.id];
          core.state.save();
          /*  */
          app.button.icon(tab.id, "OFF");
          app.button.badge.color("#8a8a8a");
          app.button.badge.text(tab.id, "!");
          return;
        }
        /*  */
        config.addon.injected[tab.id] = true;
        config.addon.timers[tab.id] = setTimeout(function () {
          delete config.addon.timers[tab.id];
          core.action.page.message(tab);
        }, 100);
      });
    });
  },
  "page": {
    "button": function (e) {
      if (!e || e.tabId === undefined) return;
      app.button.icon(e.tabId, e.icon);
    },
    "message": function (tab) {
      const state = config.addon.state[tab.id] !== undefined ? config.addon.state[tab.id] : "OFF";
      /*  */
      app.button.badge.text(tab.id, '');
      app.page.send("rulermode", {"state": state}, tab.id, null);
      app.page.send("placement", core.action.options.placement(), tab.id, null);
    },
    "escape": function (e) {
      if (!e || e.tabId === undefined) return;
      core.state.restore(function () {
        config.addon.state[e.tabId] = e.state;
        core.state.save();
        /*  */
        app.button.icon(e.tabId, e.state);
        app.button.badge.text(e.tabId, '');
        core.action.page.ruler({"id": e.tabId, "url": e.top});
      });
    },
    "ruler": function (tab) {
      if (!tab || !tab.url) return;
      /*  */
      const cond_1 = tab.url.indexOf("http") === 0;
      const cond_2 = tab.url.indexOf("file") === 0;
      if (!(cond_1 || cond_2)) {
        config.addon.state[tab.id] = "OFF";
        core.state.save();
        /*  */
        app.button.icon(tab.id, "OFF");
        app.button.badge.color("#8a8a8a");
        app.button.badge.text(tab.id, "!");
        return;
      }
      /*  */
      const state = config.addon.state[tab.id] !== undefined ? config.addon.state[tab.id] : "OFF";
      app.button.icon(tab.id, state);
      /*  */
      if (config.addon.timers[tab.id]) {
        clearTimeout(config.addon.timers[tab.id]);
        delete config.addon.timers[tab.id];
      }
      /*  */
      if (config.addon.injected[tab.id]) {
        rulerPage.alive(tab.id, function (alive) {
          if (alive) {
            core.action.page.message(tab);
          } else {
            delete config.addon.injected[tab.id];
            rulerPage.inject(tab);
          }
        });
      } else {
        rulerPage.inject(tab);
      }
    }
  }
};
