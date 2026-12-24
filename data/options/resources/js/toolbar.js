(function () {
  if (config.loaded.toolbar) return;
  /*  */
  config.loaded.toolbar = true;
  /*  */
  config.toolbar = {
    "export": function () {
      background.send("export");
    },
    "reload": function () {
      document.location.reload();
    },
    "import": function () {
      document.getElementById("importfile").click();
    },
    "reset": function () {
      const answer = confirm("Reset all settings to their defaults?");
      if (answer) background.send("reset");
    }
  };
})();
