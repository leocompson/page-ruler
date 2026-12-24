var background = (function () {
  let tmp = {};
  chrome.runtime.onMessage.addListener(function (request) {
    for (let id in tmp) {
      if (tmp[id] && (typeof tmp[id] === "function")) {
        if (request.path === "background-to-options") {
          if (request.method === id) {
            tmp[id](request.data);
          }
        }
      }
    }
  });
  /*  */
  return {
    "receive": function (id, callback) {
      tmp[id] = callback;
    },
    "send": function (id, data) {
      chrome.runtime.sendMessage({
        "method": id, 
        "data": data,
        "path": "options-to-background"
      }, function () {
        return chrome.runtime.lastError;
      });
    }
  }
})();

var config = {
  "loaded": {},
  "elements": {},
  "dragid": null,
  "timeout": null,
  "dragbutton": null,
  "orderread": function (list) {
    const order = [];
    const quick = document.querySelectorAll ? document.querySelectorAll(".quick-btn") : [];
    const source = Array.isArray(list) ? list : Array.prototype.map.call(quick, function (button) {return button.getAttribute("data-placement")});
    const base = ["grayscale", "colorful", "circular", "linear", "angular", "minimal", "guides", "percent", "spotlight", "ticks", "insets", "area"];
    /*  */
    for (let i = 0; i < source.length; i++) {
      const id = source[i];
      if (base.indexOf(id) !== -1 && order.indexOf(id) === -1) order.push(id);
    }
    for (let i = 0; i < base.length; i++) {
      if (order.indexOf(base[i]) === -1) order.push(base[i]);
    }
    return order;
  },
  "ordermove": function (parent, children, order) {
    if (!parent) return false;
    const nodes = parent.children;
    let moved = false;
    /*  */
    for (let i = 0; i < order.length; i++) {
      const node = children[order[i]];
      if (!node || node.parentElement !== parent || nodes[i] === node) continue;
      /*  */
      parent.insertBefore(node, nodes[i] || null);
      moved = true;
    }
    /*  */
    return moved;
  },
  "orderapply": function (list) {
    const cards = {};
    const buttons = {};
    const order = config.orderread(list);
    const metrics = document.querySelectorAll(".metric");
    const quick = document.querySelectorAll(".quick-btn");
    const panel = document.getElementById("panel-placement");
    const layout = document.documentElement.getAttribute("layout");
    /*  */
    const top = layout === "tabs" && panel ? panel.scrollTop : window.scrollY;
    const qparent = quick.length ? quick[0].parentElement : null;
    const cparent = metrics.length ? metrics[0].parentElement : null;
    /*  */
    for (let i = 0; i < quick.length; i++) buttons[quick[i].getAttribute("data-placement")] = quick[i];
    for (let i = 0; i < metrics.length; i++) {
      const radio = metrics[i].querySelector ? metrics[i].querySelector("input") : null;
      if (radio) cards[radio.id] = metrics[i];
    }
    /*  */
    const qmoved = config.ordermove(qparent, buttons, order);
    const cmoved = config.ordermove(cparent, cards, order);
    if (!qmoved && !cmoved) return;
    /*  */
    if (layout === "tabs" && panel) panel.scrollTop = top;
    else window.scrollTo(window.scrollX, top);
  },
  "quickclick": function (e) {
    const button = e.currentTarget ? e.currentTarget : e.target;
    const id = button.getAttribute("data-placement");
    const radio = config.elements[id];
    /*  */
    if (!radio) return;
    /*  */
    radio.checked = true;
    background.send("store", config.read());
    /*  */
    const card = radio.closest ? radio.closest(".metric") : null;
    if (card && card.scrollIntoView) {
      const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      card.scrollIntoView({"behavior": reduce ? "auto" : "smooth", "block": "center"});
    }
  },
  "dragstart": function (e) {
    const button = e.currentTarget ? e.currentTarget : e.target;
    /*  */
    config.dragid = button.getAttribute("data-placement");
    config.dragbutton = button;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", config.dragid);
    }
    /*  */
    if (button.classList) button.classList.add("dragging");
  },
  "dragover": function (e) {
    const target = e.currentTarget ? e.currentTarget : e.target;
    const source = config.dragbutton;
    /*  */
    if (!source || !target || source === target) return;
    /*  */
    if (e.preventDefault) e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    /*  */
    const box = target.getBoundingClientRect ? target.getBoundingClientRect() : null;
    const after = box && e.clientX !== undefined ? e.clientX > box.left + box.width / 2 : false;
    const next = after ? target.nextElementSibling : target;
    /*  */
    if (source.parentElement && source.parentElement === target.parentElement) {
      const adjacent = next ? source === next : source === target.parentElement.lastElementChild;
      if (!adjacent) target.parentElement.insertBefore(source, next);
    }
    /*  */
    const sid = source.getAttribute("data-placement");
    const tid = target.getAttribute("data-placement");
    const sourceRadio = config.elements[sid];
    const targetRadio = config.elements[tid];
    const sourceCard = sourceRadio && sourceRadio.closest ? sourceRadio.closest(".metric") : null;
    const targetCard = targetRadio && targetRadio.closest ? targetRadio.closest(".metric") : null;
    /*  */
    if (sourceCard && targetCard && sourceCard.parentElement && sourceCard.parentElement === targetCard.parentElement) {
      const cardNext = after ? targetCard.nextElementSibling : targetCard;
      const cardAdjacent = cardNext ? sourceCard === cardNext : sourceCard === targetCard.parentElement.lastElementChild;
      /*  */
      if (!cardAdjacent) targetCard.parentElement.insertBefore(sourceCard, cardNext);
    }
  },
  "drop": function (e) {
    if (e.preventDefault) e.preventDefault();
  },
  "dragend": function (e) {
    const button = config.dragbutton ? config.dragbutton : (e && e.currentTarget ? e.currentTarget : null);
    if (button && button.classList) button.classList.remove("dragging");
    const dragged = config.dragid !== null && config.dragid !== undefined;
    config.dragid = null;
    config.dragbutton = null;
    if (dragged) background.send("store", config.read());
  },
  "pickpreview": function (e) {
    const previews = e.currentTarget;
    const metric = previews && previews.closest ? previews.closest(".metric") : null;
    const radio = metric && metric.querySelector ? metric.querySelector("input") : null;
    if (!radio || radio.checked) return;
    /*  */
    radio.checked = true;
    background.send("store", config.read());
  },
  "movetop": function () {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const options = {"top": 0, "behavior": reduce ? "auto" : "smooth"};
    const panel = document.getElementById("panel-placement");
    /*  */
    if (document.documentElement.getAttribute("layout") === "tabs" && panel && panel.scrollTo) panel.scrollTo(options);
    else window.scrollTo(options);
  },
  "topupdate": function () {
    const row = config.elements.totoprow;
    if (!row) return;
    /*  */
    const layout = document.documentElement.getAttribute("layout");
    const panel = document.getElementById("panel-placement");
    const offset = layout === "tabs" ? (panel ? panel.scrollTop : 0) : (window.scrollY !== undefined ? window.scrollY : window.pageYOffset);
    /*  */
    if (offset > 240) row.setAttribute("visible", '');
    else row.removeAttribute("visible");
  },
  "status": function (message, type) {
    const node = document.getElementById("status");
    if (!node) return;
    /*  */
    node.textContent = message;
    node.setAttribute("visible", '');
    node.setAttribute("type", type ? type : "ok");
    /*  */
    if (config.timeout) clearTimeout(config.timeout);
    config.timeout = setTimeout(function () {
      config.timeout = null;
      node.textContent = '';
      node.removeAttribute("type");
      node.removeAttribute("visible");
    }, 4000);
  },
  "load": function () {
    const ids = [
      "reload",
      "reset",
      "export",
      "import",
      "style",
      "theme",
      "pagewidth",
      "support",
      "donation",
      "adjust",
      "scroll",
      "snap",
      "rulers",
      "rulertool",
      "rulerinfo",
      "quickplacement",
      "movetop",
      "rem",
      "big",
      "pointers",
      "metrics",
      "totop",
      "totoprow",
      "darktheme",
      "rulerpanel",
      "rulertheme",
      "rulercolor",
      "rulerlines",
      "rulerunit",
      "rulerwidth",
      "rulerunitcard",
      "rulerinfogrow",
      "rulersize",
      "ruleropacity",
      "rulerfont",
      "rulerlabelsize",
      "rulerlabelweight",
      "rulerlabelcolor",
      "tab-settings",
      "tab-placement",
      "tab-ruler",
      "tab-help",
      "help-back",
      "importfile"
    ];
    /*  */
    ids.forEach(function (id) {
      config.elements[id.replace("-", '')] = document.getElementById(id);
    });
    /*  */
    config.reachable([
      config.elements.reload,
      config.elements.reset,
      config.elements.export,
      config.elements.import,
      config.elements.style,
      config.elements.theme,
      config.elements.support,
      config.elements.donation
    ]);
    /*  */
    config.elements.theme.addEventListener("click", config.theme);
    config.elements.style.addEventListener("click", config.layout);
    config.elements.totop.addEventListener("click", config.movetop);
    config.elements.helpback.addEventListener("click", config.help.back);
    config.elements.reset.addEventListener("click", config.toolbar.reset);
    config.elements.reload.addEventListener("click", config.toolbar.reload);
    config.elements.export.addEventListener("click", config.toolbar.export);
    config.elements.import.addEventListener("click", config.toolbar.import);
    config.elements.darktheme.addEventListener("change", config.themechange);
    config.elements.importfile.addEventListener("change", config.files.read);
    config.elements.support.addEventListener("click", function () {background.send("support")});
    config.elements.donation.addEventListener("click", function () {background.send("donation")});
    /*  */
    [
      "settings",
      "placement",
      "ruler",
      "help"
    ].forEach(function (id) {
      config.guardsection(document.getElementById("section-" + id));
    });
    /*  */
    [
      "tab-settings",
      "tab-placement",
      "tab-ruler",
      "tab-help"
    ].forEach(function (id) {
      config.elements[id.replace("-", '')].addEventListener("click", function () {config.tabs(id.replace("tab-", ''))});
    });
    /*  */
    [
      "grayscale",
      "colorful",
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
    ].forEach(function (id) {
      config.elements[id] = document.getElementById(id);
    });
    /*  */
    [
      "grayscale",
      "colorful",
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
    ].forEach(function (id) {
      config.elements[id].addEventListener("change", function () {background.send("store", config.read())});
    });
    /*  */
    [
      "adjust",
      "scroll",
      "snap",
      "rulers",
      "rulertool",
      "rulerinfo",
      "rulerpanel",
      "quickplacement",
      "movetop",
      "rem",
      "big",
      "pointers",
      "rulertheme",
      "rulercolor",
      "rulerlines",
      "rulerunit",
      "rulerwidth",
      "rulerunitcard",
      "rulerinfogrow",
      "rulersize",
      "ruleropacity",
      "rulerfont",
      "rulerlabelsize",
      "rulerlabelweight",
      "rulerlabelcolor",
      "pagewidth"
    ].forEach(function (id) {
      config.elements[id].addEventListener("change", function () {background.send("store", config.read())});
    });
    /*  */
    const quick = document.querySelectorAll(".quick-btn");
    for (let i = 0; i < quick.length; i++) {
      quick[i].setAttribute("draggable", "true");
      quick[i].addEventListener("click", config.quickclick);
      quick[i].addEventListener("dragstart", config.dragstart);
      quick[i].addEventListener("dragover", config.dragover);
      quick[i].addEventListener("drop", config.drop);
      quick[i].addEventListener("dragend", config.dragend);
    }
    /*  */
    const previews = document.querySelectorAll(".metric .previews");
    for (let i = 0; i < previews.length; i++) previews[i].addEventListener("click", config.pickpreview);
    /*  */
    config.layoutset(document.documentElement.getAttribute("layout") === "simple" ? "simple" : "tabs");
    /*  */
    const panel = document.getElementById("panel-placement");
    if (panel) panel.addEventListener("scroll", config.topupdate);
    window.addEventListener("scroll", config.topupdate);
    /*  */
    config.topupdate();
    background.send("load");
    /*  */
    document.addEventListener("click", config.help.click);
  }
};
