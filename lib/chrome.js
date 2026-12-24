var app = {};

app.error = function () {
  return chrome.runtime.lastError;
};

app.options = {
  "port": null,
  "message": {},
  "receive": function (id, callback) {
    if (id) {
      app.options.message[id] = callback;
    }
  },
  "send": function (id, data) {
    if (id) {
      chrome.runtime.sendMessage({"data": data, "method": id, "path": "background-to-options"}, app.error);
    }
  },
  "post": function (id, data) {
    if (id) {
      if (app.options.port) {
        app.options.port.postMessage({"data": data, "method": id, "path": "background-to-options"});
      }
    }
  }
};

app.button = {
  "on": {
    "clicked": function (callback) {
      chrome.action.onClicked.addListener(function (e) {
        app.storage.load(function () {
          callback(e);
        }); 
      });
    }
  },
  "title": function (tabId, title, callback) {
    if (title) {
      let options = {"title": title};
      if (tabId) options["tabId"] = tabId;
      chrome.action.setTitle(options, function (e) {
        if (callback) callback(e);
      });
    }
  },
  "icon": function (tabId, path, callback) {
    if (path && typeof path === "object") {
      const options = {"path": path};
      if (tabId) options["tabId"] = tabId;
      chrome.action.setIcon(options, function (e) {
        if (callback) callback(e);
      });
    } else {
      const options = {
        "path": {
          "16": "../data/icons/" + (path ? path + '/' : '') + "16.png",
          "32": "../data/icons/" + (path ? path + '/' : '') + "32.png",
          "48": "../data/icons/" + (path ? path + '/' : '') + "48.png",
          "64": "../data/icons/" + (path ? path + '/' : '') + "64.png"
        }
      };
      /*  */
      if (tabId) options["tabId"] = tabId;
      chrome.action.setIcon(options, function (e) {
        if (callback) callback(e);
      }); 
    }
  },
  "badge": {
    "color": function (color) {
      chrome.action.setBadgeBackgroundColor({"color": color});
      let tmp = chrome.runtime.lastError;
    },
    "text": function (tabId, badge, callback) {
      if (tabId) {
        chrome.action.setBadgeText({
          "tabId": tabId,
          "text": badge + ''
        }, function (e) {
          let tmp = chrome.runtime.lastError;
          if (callback) callback(e);
        });
      } else {
        chrome.action.setBadgeText({"text": badge + ''}, function (e) {
          let tmp = chrome.runtime.lastError;
          if (callback) callback(e);
        });
      }
    }
  }
};

app.storage = {
  "local": {},
  "read": function (id) {
    return app.storage.local[id];
  },
  "update": function (callback) {
    if (app.session) app.session.load();
    /*  */
    chrome.storage.local.get(null, function (e) {
      app.storage.local = e;
      if (callback) {
        callback("update");
      }
    });
  },
  "write": function (id, data, callback) {
    let tmp = {};
    tmp[id] = data;
    app.storage.local[id] = data;
    /*  */
    chrome.storage.local.set(tmp, function (e) {
      if (callback) {
        callback(e);
      }
    });
  },
  "load": function (callback) {
    const keys = Object.keys(app.storage.local);
    if (keys && keys.length) {
      if (callback) {
        callback("cache");
      }
    } else {
      app.storage.update(function () {
        if (callback) callback("disk");
      });
    }
  },
  "clear": function (callback) {
    chrome.storage.local.clear(function () {
      app.storage.local = {};
      if (callback) {
        callback("clear");
      }
    });
  }
};

app.session = {
  "local": {},
  "read": function (id) {
    return app.session.local[id];
  },
  "load": function (callback) {
    chrome.storage.session.get(null, function (e) {
      app.session.local = e;
      if (callback) callback("load");
    });
  },
  "clear": function (callback) {
    chrome.storage.session.clear(function () {
      app.session.local = {};
      if (callback) callback("clear");
    });
  },
  "write": function (id, data, callback) {
    let tmp = {};
    tmp[id] = data;
    app.session.local[id] = data;
    chrome.storage.session.set(tmp, function (e) {
      if (callback) {
        callback(e);
      }
    });
  },
  "restore": function (id, callback) {
    if (chrome.sessions) {
      chrome.sessions.restore(id, function (session) {
        if (session) {
          if (callback) {
            callback(session);
          }
        }
      });
    }
  },
  "query": {
    "closed": function (filter, callback) {
      if (chrome.sessions) {
        if (filter) {
          chrome.sessions.getRecentlyClosed(filter, function (sessions) {
            if (sessions && sessions.length) {
              callback(sessions);
            }
          });
        } else {
          chrome.sessions.getRecentlyClosed(function (sessions) {
            if (sessions && sessions.length) {
              callback(sessions);
            }
          });
        }
      }
    }
  }
};

app.on = {
  "management": function (callback) {
    chrome.management.getSelf(callback);
  },
  "uninstalled": function (url) {
    chrome.runtime.setUninstallURL(url, function () {});
  },
  "installed": function (callback) {
    chrome.runtime.onInstalled.addListener(function (e) {
      app.storage.load(function () {
        callback(e);
      });
    });
  },
  "startup": function (callback) {
    chrome.runtime.onStartup.addListener(function (e) {
      app.storage.load(function () {
        callback(e);
      });
    });
  },
  "storage": function (callback) {
    chrome.storage.onChanged.addListener(function (changes, namespace) {
      app.storage.update(function () {
        if (callback) {
          callback(changes, namespace);
        }
      });
    });
  },
  "message": function (callback) {
    chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
      app.storage.load(function () {
        callback(request, sender, sendResponse);
      });
      /*  */
      return true;
    });
  }
};

app.page = {
  "port": null,
  "message": {},
  "sender": {
    "port": {}
  },
  "receive": function (id, callback) {
    if (id) {
      app.page.message[id] = callback;
    }
  },
  "post": function (id, data, tabId) {
    if (id) {
      if (tabId) {
        if (app.page.sender.port[tabId]) {
          app.page.sender.port[tabId].postMessage({"data": data, "method": id, "path": "background-to-page"});
        }
      } else if (app.page.port) {
        app.page.port.postMessage({"data": data, "method": id, "path": "background-to-page"});
      }
    }
  },
  "send": function (id, data, tabId, frameId) {
    if (id) {
      chrome.tabs.query({}, function (tabs) {
        let tmp = chrome.runtime.lastError;
        if (tabs && tabs.length) {
          tabs.forEach(function (tab) {
            if (tab) {
              const message = {
                "method": id, 
                "data": Object.assign({}, data ? data : {}), 
                "path": "background-to-page"
              };
              /*  */
              message.data.tabId = message.data.tabId ? message.data.tabId : tab.id;
              message.data.top = message.data.top ? message.data.top : (tab.url ? tab.url : '');
              message.data.title = message.data.title ? message.data.title : (tab.title ? tab.title : '');
              /*  */
              if (tabId !== null && tabId !== undefined) {
                if (tabId === tab.id) {
                  if (frameId !== null && frameId !== undefined) {
                    chrome.tabs.sendMessage(tab.id, message, {"frameId": frameId}, app.error);
                  } else {
                    chrome.tabs.sendMessage(tab.id, message, app.error);
                  }
                }
              } else {
                chrome.tabs.sendMessage(tab.id, message, app.error);
              }
            }
          });
        }
      });
    }
  }
};

app.tab = {
  "open": function (url, index, active, callback) {
    const properties = {
      "url": url, 
      "active": active !== undefined ? active : true
    };
    /*  */
    if (index !== undefined) {
      if (typeof index === "number") {
        properties.index = index + 1;
      }
    }
    /*  */
    chrome.tabs.create(properties, function (tab) {
      if (callback) callback(tab);
    }); 
  },
  "query": {
    "index": function (callback) {
      chrome.tabs.query({"active": true, "currentWindow": true}, function (tabs) {
        let tmp = chrome.runtime.lastError;
        if (tabs && tabs.length) {
          callback(tabs[0].index);
        } else callback(undefined);
      });
    },
    "active": function (callback) {
      chrome.tabs.query({"active": true, "currentWindow": true}, function (tabs) {
        let tmp = chrome.runtime.lastError;
        if (tabs && tabs.length) {
          callback(tabs[0]);
        } else callback(undefined);
      });
    }
  },
  "inject": {
    "js": function (options, callback) {
      if (chrome.scripting) {
        chrome.scripting.executeScript(options, function (e) {
          let tmp = chrome.runtime.lastError;
          if (callback) callback(e);
        });
      }
    },
    "css": function (options, callback) {
      if (chrome.scripting) {
        chrome.scripting.insertCSS(options, function (e) {
          let tmp = chrome.runtime.lastError;
          if (callback) callback(e);
        });
      }
    }
  },
  "on": {
    "removed": function (callback) {
      chrome.tabs.onRemoved.addListener(function (tabId, removeInfo) {
        app.storage.load(function () {
          callback(tabId);
        }); 
      });
    },
    "updated": function (callback) {
      chrome.tabs.onUpdated.addListener(function (tabId, info, tab) {
        app.storage.load(function () {
          if (info && (info.status || info.url)) {
            callback(info, tab);
          }
        });
      });
    }
  }
};
