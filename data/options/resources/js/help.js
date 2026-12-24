(function () {
  if (config.loaded.help) return;
  /*  */
  config.loaded.help = true;
  /*  */
  config.help = {
    "last": null,
    "timer": null,
    "return": "placement",
    "panel": function (node) {
      return config.help.up(node, function (n) {return n.className && n.className.indexOf("panels") === 0});
    },
    "clear": function () {
      const marked = document.querySelectorAll(".help-target, .help-jump");
      for (let i = 0; i < marked.length; i++) {
        marked[i].classList.remove("help-target");
        marked[i].classList.remove("help-jump");
      }
    },
    "click": function (e) {
      const target = e.target && e.target.closest ? e.target.closest(".help-pointer, .help-goto") : null;
      if (!target) return;
      e.preventDefault();
      const article = target.getAttribute("data-help");
      if (article) config.help.open(article);
      else config.help.goto(target.getAttribute("data-goto"));
    },
    "up": function (node, callback) {
      let current = node;
      /*  */
      while (current) {
        if (callback(current)) return current;
        current = current.parentElement;
      }
      /*  */
      return null;
    },
    "back": function () {
      const help = config.help;
      /*  */
      if (document.documentElement.getAttribute("layout") === "tabs") {
        config.tabs(help.return ? help.return : "placement");
      } else if (help.last) {
        help.goto(help.last);
      } else {
        window.scrollTo(0, 0);
      }
    },
    "mark": function (node, cls) {
      const help = config.help;
      if (help.timer) clearTimeout(help.timer);
      help.clear();
      /*  */
      if (node) {
        void node.offsetWidth;
        node.classList.add(cls);
      }
      /*  */
      help.timer = setTimeout(function () {
        help.timer = null;
        help.clear();
      }, 1700);
    },
    "scroll": function (node) {
      if (!node) return;
      /*  */
      const panel = config.help.panel(node);
      /*  */
      if (document.documentElement.getAttribute("layout") === "tabs" && panel) {
        const header = panel.querySelector(".help-header");
        const offset = header ? header.offsetHeight + 12 : 16;
        panel.scrollTop = panel.scrollTop + node.getBoundingClientRect().top - panel.getBoundingClientRect().top - offset;
      } else {
        const bar = window.innerWidth <= 700 ? 42 : 0;
        let offset = bar + 24;
        /*  */
        if (node.closest && node.closest(".help")) {
          const header = document.querySelector(".help-header");
          if (header) offset = bar + header.offsetHeight + 12;
        }
        /*  */
        window.scrollTo(0, Math.max(0, window.scrollY + node.getBoundingClientRect().top - offset));
      }
    },
    "open": function (id) {
      const help = config.help;
      const node = document.getElementById("help-" + id);
      /*  */
      if (!node) return;
      /*  */
      const section = help.up(node, function (n) {return n.tagName === "DETAILS"});
      if (section) section.open = true;
      /*  */
      if (document.documentElement.getAttribute("layout") === "tabs") {
        const active = localStorage.getItem("activetab");
        if (active && active !== "help") help.return = active;
        config.tabs("help");
      }
      /*  */
      help.last = id;
      help.scroll(node);
      help.mark(node, "help-target");
      node.setAttribute("tabindex", "-1");
      node.focus({"preventScroll": true});
    },
    "goto": function (id) {
      const help = config.help;
      const control = document.getElementById(id);
      if (!control) return;
      /*  */
      const row = control.parentElement || control;
      const section = help.up(row, function (n) {return n.tagName === "DETAILS"});
      if (section) section.open = true;
      /*  */
      if (document.documentElement.getAttribute("layout") === "tabs") {
        const panel = help.panel(row);
        if (panel) config.tabs(panel.id.replace("panel-", ""));
      }
      /*  */
      help.scroll(row);
      help.mark(row, "help-jump");
      control.focus({"preventScroll": true});
    }
  };
})();
