(function () {
  if (config.loaded.bind) return;
  /*  */
  config.loaded.bind = true;
  /*  */
  background.receive("storage", config.render);
  background.receive("reset", config.files.reset);
  background.receive("export", config.files.exported);
  background.receive("import", config.files.imported);
  /*  */
  config.cached();
  window.addEventListener("load", config.load, false);
})();
