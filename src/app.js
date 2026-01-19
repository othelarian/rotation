
function getElt(req, all = false) {
  return (all)? document.querySelectorAll(req) : document.querySelector(req);
}

function links() {
  const cpts = ["seconds"];
  for (const blk of cpts) { for (const elt in app[blk]) {
    app[blk][elt] = getElt(`#${blk}-${elt}`);
  }}
}

function parseUrl() {
  //
  //
  //
  return {};
}

// #################################################

const toolbar = {
  // attributes =======================
  root: null,
  showed: "base",
  // methods ==========================
  activate: function() {
    app.toolbar.root.classList.remove("hide");
    app.root.classList.add("config");
    app.state = "config";
    //
    //
    //
  },
  deactivate: function() {
    app.toolbar.root.classList.add("hide");
    app.root.classList.remove("config");
    app.state = "normal";
    //
    //
    //
  },
  findRoot: function() { app.toolbar.root = getElt(".toolbar"); },
  mode: function(nw) {
    //
    //
    //
  },
  step: function(dir, part) {
    //
    //
    //app.update(true); //forced, so no need to update the cfg back
    //
  },
  toggleTimer: function() {
    //
    // TODO: stop the timer
    //
    const btnTog = getElt("#toolbar-togtime");
    const btnsStep = getElt(".step", true);
    //
    app.stillact = !app.stillact;
    if (app.stillact) {
      //
      app.update();
      //
    } else {
      //
      clearTimeout(app.timer);
      app.timer = null;
      //
    }
    btnTog.textContent = (app.stillact)? "stop" : "start";
  },
  update: function() {
    //
    //
  }
};

// #################################################

const app = {
  // attributes =======================
  actives: [
    ["seconds","pick"]
  ],
  last: 0,
  lastStopped: 0,
  root: null,
  stillact: true,
  state: "normal",
  timer: null,
  toolbar: toolbar,
  // objects ==========================
  seconds: {pick: null},
  // methods ==========================
  init: function() {
    app.root = getElt("svg");
    app.toolbar.findRoot();
    links();
    const cfg = parseUrl();
    document.body.addEventListener("keyup", app.keyed);
    app.update();
    //
    //
    // TODO: generate the url back if parseUrl gives nothing
    //
  },
  keyed: function(evt) { if (evt.shiftKey && evt.key == "S") {
    if (app.state == "normal") { app.toolbar.activate(); }
    else if (app.state == "config") { app.toolbar.deactivate(); }
  }},
  update: function(forced = false) {
    //
    const cdte = new Date();
    //
    //
    const disp = {
      seconds: [cdte.getSeconds(), 6],
      minutes: [cdte.getMinutes(), 6]
    };
    const calc = {
      pick: function setPick(ratio) { return `rotate(${-90 + ratio[0] * ratio[1]})`; },
    };
    for (const [blk, elt] of app.actives) {
      app[blk][elt].setAttribute("transform", calc[elt](disp[blk]));
    }
    if (app.state == "config" && !forced) { app.toolbar.update(); }
    if (app.stillact) {
      app.timer = setTimeout(app.update, 1000 - (new Date().getMilliseconds()));
    }
  }
};

