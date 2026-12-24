(function () {
  if (config.loaded.files) return;
  /*  */
  config.loaded.files = true;
  /*  */
  config.files = {
    "exported": function (e) {
      if (!e || !e.json) return;
      /*  */
      const blob = new Blob([e.json], {"type": "application/json"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      /*  */
      a.setAttribute("href", url);
      a.setAttribute("download", "page-ruler-settings.json");
      /*  */
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () {URL.revokeObjectURL(url)}, 1000);
      /*  */
      config.status("Settings exported.", "ok");
    },
    "imported": function (e) {
      if (e && e.ok) config.status("Settings imported.", "ok");
      else config.status(e && e.error ? e.error : "Import failed.", "error");
    },
    "reset": function () {
      config.help.return = "placement";
      config.help.last = null;
      if (config.help.timer) clearTimeout(config.help.timer);
      config.help.timer = null;
      config.help.clear();
      config.tabs("placement");
      config.status("Settings reset to defaults.", "ok");
    },
    "read": function (e) {
      const input = document.getElementById("importfile");
      const file = e.target.files && e.target.files.length ? e.target.files[0] : null;
      input.value = '';
      /*  */
      if (!file) return;
      /*  */
      const reader = new FileReader();
      reader.onload = function () {
        try {
          background.send("import", JSON.parse(reader.result));
        } catch (err) {
          config.status("Not a valid JSON file.", "error");
        }
      };
      /*  */
      reader.readAsText(file);
    }
  };
})();
