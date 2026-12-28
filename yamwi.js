// https://stackoverflow.com/questions/1144783/how-do-i-replace-all-occurrences-of-a-string-in-javascript
function replaceIt(str,find,replace) {
    if(str === null) {return "";}
    else {return str.replace(new RegExp(find,'g'), replace);}}
// convert base64 encoded string to a URL-safe string
// See page 7 of https://www.rfc-editor.org/rfc/rfc4648.txt
function b64toa(b64) {return replaceIt(replaceIt(replaceIt(b64,'=','-'),'\\+','_'),'\\/','~');}
// convert string to base64
function atob64(str) {return replaceIt(replaceIt(replaceIt(str,'-','='),'_','+'),'~','/');}
// decode 'dirty' base64 string
function atou(str) {return decodeURIComponent(escape(atob(atob64(str))));}
// encode string to 'dirty' base64
function utoa(str) {return b64toa(btoa(unescape(encodeURIComponent(str))));}

// utoa("x : π+α;"); // "eCA6IM_AK86xOw--"
// atou("eCA6IM_AK86xOw--" ); // "x : π+α;"
// utoa("x : π+α/𝐁;"); // "eCA6IM_AK86xL~CdkIE7"
// atou("eCA6IM_AK86xL~CdkIE7"); // "x : π+α/𝐁;"
// utoa("x : π+α/𝐁; "); // "eCA6IM_AK86xL~CdkIE7IA--"
// atou("eCA6IM_AK86xL~CdkIE7IA--"); // "x : π+α/𝐁;"

/////////////////////////
// Update the textarea //
/////////////////////////
function updateTextArea(ta) {
    var txta = document.getElementById(ta);
    const thisurl = new URL(location.href);
    const max = thisurl.searchParams.get('max');
    if (max === null) {} else {txta.value = atou(thisurl.searchParams.get('max'));}
}
document.addEventListener("DOMContentLoaded", () => {updateTextArea('max');});

//////////////////////////////////////////////////////////////////////
// HIGHLIGHT.JS                                                     //
// https://highlightjs.readthedocs.io/en/latest/readme.html         //
//////////////////////////////////////////////////////////////////////
document.addEventListener('DOMContentLoaded', (event) => {
    document.querySelectorAll('pre.interpreted').forEach((el) => {hljs.highlightElement(el);});
    document.querySelectorAll('pre.verbatim').forEach((el) => {hljs.highlightElement(el);});
    document.querySelectorAll('pre.enhanced-ascii-art').forEach((el) => {hljs.highlightElement(el);});});


//////////////////////////////////////////////////////////////////////
// Buttons                                                          //
//////////////////////////////////////////////////////////////////////
function make_menu_action(menuId) {
    var menu = document.getElementById(menuId);
    if (!menu) return;

    menu.addEventListener("change", function () {
        if (!this.value) return;

        var textarea = document.getElementById("max");
        // On ajoute toujours une nouvelle ligne si nécessaire, peu importe le contenu précédent
        var maybe_newline = (textarea.value === "" || textarea.value.endsWith("\n")) ? "" : "\n";

        // Plus de replace ! On prend la commande telle quelle
        textarea.value += maybe_newline + this.value;
        textarea.focus();
        this.value = "";
    });
}

document.addEventListener('DOMContentLoaded', (event) => {
    make_menu_action("menu-simplify");
    make_menu_action("menu-solve");
    make_menu_action("menu-deriv");
    make_menu_action("menu-ana");
    make_menu_action("menu-plot");
    make_menu_action("menu-matrix");
});

// Unstructured output from Maxima:
// Hide/Show piece-by-piece:
function hide_show_element(n) {
    var e = document.getElementById('unst'+n);
    var a = document.getElementById('unstclicka'+n);
    if (e.style.display == "") {
	e.style.display="none";
	a.innerText = "show it";
    }
    else {
	e.style.display="";
	a.innerText = "hide it";
    }
}
// Hide/Show the entirety
function hide_show_unstructured_text(value) {
    var u = document.getElementsByClassName('unstructured');
    if(u.length>0) {
	var m = document.getElementById('hideshowunst');
	var hs = value.match(/Hide/);
	if (hs===null) {// unstructured is currently hidden
	    Array.from(u).forEach(function(item){ item.style.display="";});
	    m.value="Hide Extra Output";
	} else {
	    Array.from(u).forEach(function(item){ item.style.display="none";});
	    m.value="Show Extra Output";}}}
// If document contains no unstructured content, then hide the button
document.addEventListener('DOMContentLoaded',(event) => {
    var u = document.getElementsByClassName('unstructured');
    if (u.length==0)
	document.getElementById('hideshowunst').style.display="none";});

//////////////////////////////////////////////////////////////////////
// Automatically resize the input textarea                          //
//////////////////////////////////////////////////////////////////////
document.addEventListener('DOMContentLoaded', (event) => {
    document.querySelectorAll("textarea").forEach(function(textarea) {
	textarea.style.height = textarea.scrollHeight + "px";
	textarea.style.overflowY = "hidden";

	textarea.addEventListener("input", function() {
	    this.style.height = "auto";
	    this.style.height = this.scrollHeight + "px";
	});
    })});

//////////////////////////////////////////////////////////////////////
// Toggle output format                                             //
//////////////////////////////////////////////////////////////////////
function show_in_output(n,types,inout) {
    var type = (n >= 0 && n < types.length) ? types[n] : types[0];
    var turn_on_off = function (t) {
	var stle = (type == t) ? "flex" : "none";
	var e = document.getElementsByClassName(inout+t);
	for (i=0; i<e.length; i++) {
	    e[i].style.display = stle;
	}};
    types.map(turn_on_off);
};

// see yawmi_display2d in yamwi.mac
function show_output(n) {show_in_output(n,["ascii", "ascii-art", "enhanced-ascii-art", "mathml", "tex-mathjax", "lisp"],"output ");};
// see yawmi_display1d in yamwi.mac
function show_input(n) {show_in_output(n,["interpreted", "verbatim", "lisp"],"inputcode ");};
document.addEventListener('DOMContentLoaded', (event) => {show_input(1);});


/* ====================================================================
   Yamwi UI additions: session history + graph assistants.
   Append this file's content to yamwi.js.
   The HTML is created here; index.php only contains the mount points
   #yamwi-history, #yamwi-graph-buttons and #yamwi-graph-assistant.
   ==================================================================== */

/* ---------- small DOM helpers ---------- */
function yamwiEsc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ====================================================================
   Session history (localStorage)
   ==================================================================== */
var YamwiHistory = (function () {
  var KEY = 'yamwi_sessions';
  var MAX = 10;
  var menu = null;

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }

  function save() {                       // called from yamwi.php
    var ta = document.getElementById('max');
    if (!ta) return;
    var content = ta.value.trim();
    if (!content) return;
    try {
      var h = read();
      if (h.length > 0 && h[0].content === content) return;
      h.unshift({
        label: new Date().toLocaleString('en-GB', {
          day: '2-digit', month: '2-digit', year: 'numeric',
          hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        content: content
      });
      localStorage.setItem(KEY, JSON.stringify(h.slice(0, MAX)));
    } catch (e) {
      console.warn('Yamwi: unable to save session.', e);
    }
  }

  function build() {
    var h = read();
    if (h.length === 0) {
      menu.innerHTML = '<div class="yamwi-history-empty">No saved sessions</div>';
      return;
    }
    var html = h.map(function (s, i) {
      var flat = s.content.replace(/\s+/g, ' ');
      var preview = flat.slice(0, 45) + (flat.length > 45 ? '…' : '');
      return '<div class="yamwi-history-item" data-index="' + i + '">' +
             '<div class="yamwi-history-label">' + yamwiEsc(s.label) + '</div>' +
             '<div class="yamwi-history-preview">' + yamwiEsc(preview) + '</div></div>';
    }).join('');
    menu.innerHTML = html + '<div class="yamwi-history-clear">🗑 Clear all history</div>';
  }

  function toggle() {
    if (menu.classList.contains('is-open')) { menu.classList.remove('is-open'); return; }
    var rect = document.getElementById('yamwi-history-btn').getBoundingClientRect();
    menu.style.top = (rect.bottom + 4) + 'px';
    menu.style.right = (window.innerWidth - rect.right) + 'px';
    build();
    menu.classList.add('is-open');
  }

  function load(index) {
    var ta = document.getElementById('max');
    var h = read();
    if (ta && h[index]) ta.value = h[index].content;
    menu.classList.remove('is-open');
  }

  function clear() {
    if (confirm('Clear all session history?')) {
      try { localStorage.removeItem(KEY); } catch (e) {}
      menu.classList.remove('is-open');
    }
  }

  function init() {
    var host = document.getElementById('yamwi-history');
    if (!host) return;
    host.innerHTML = '<button id="yamwi-history-btn" type="button" class="yamwi-history-btn">History ▾</button>' +
                     '<div id="yamwi-history-menu" class="yamwi-history-menu"></div>';
    menu = document.getElementById('yamwi-history-menu');

    document.getElementById('yamwi-history-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      toggle();
    });
    menu.addEventListener('click', function (e) {
      var item = e.target.closest('.yamwi-history-item');
      if (item) { load(parseInt(item.dataset.index, 10)); return; }
      if (e.target.closest('.yamwi-history-clear')) clear();
    });
    document.addEventListener('click', function (e) {
      if (!host.contains(e.target)) menu.classList.remove('is-open');
    });
  }

  return { init: init, save: save };
})();

/* kept as a global because yamwi.php calls it */
function autoSaveSession() { YamwiHistory.save(); }

/* ====================================================================
   Graph assistants (2D curve, 2D parametric, 3D surface, 3D curve)
   ==================================================================== */
var YamwiGraphAssistant = (function () {
  var current = '2d';

  var COLORS    = ['black', 'blue', 'red', 'green', 'magenta', 'cyan', 'brown', 'yellow'];
  var COLORS_3D = ['black', 'blue', 'red', 'green', 'magenta', 'cyan', 'brown', 'orange'];
  var PALETTES = [
    ['[blue,cyan,green,yellow,orange,red]', 'Rainbow (blue→red)'],
    ['[red,orange,yellow]',                 'Warm (red→yellow)'],
    ['[black,white]',                       'Grayscale'],
    ['[violet,blue,cyan,green]',            'Cool (violet→green)'],
    ['[blue,cyan,white]',                   'Ocean (blue→white)']
  ];
  var BUTTONS = [
    ['2d',      'ga-2d',      '📈 2D curve',   '2D graph assistant'],
    ['param2d', 'ga-param2d', '🔄 2D param',   '2D parametric curve assistant'],
    ['3d',      'ga-3d',      '🧊 3D surface', '3D graph assistant'],
    ['param3d', 'ga-param3d', '🌀 3D curve',   '3D parametric curve assistant']
  ];
  var TITLES = {
    '2d':      ['📈 2D curve assistant', 'Generates a wxdraw2d(...) with one or two explicit curves.'],
    'param2d': ['🔄 2D parametric curve assistant', 'Generates a wxdraw2d(...) with parametric(x(t),y(t),t,...)'],
    '3d':      ['🧊 3D graph assistant', 'Generates a wxdraw3d(...) for an explicit surface z=f(x,y).'],
    'param3d': ['🌀 3D parametric curve assistant', 'Generates a wxdraw3d(...) with parametric(x(t),y(t),z(t),t,...).']
  };

  /* ----- form building blocks ----- */
  function input(id, label, ph, o) {
    o = o || {};
    return '<label>' + label + '<br><input id="' + id + '" type="text" placeholder="' + yamwiEsc(ph) + '"' +
           (o.value ? ' value="' + yamwiEsc(o.value) + '"' : '') +
           ' class="ga-input' + (o.mono ? ' ga-mono' : '') + '"></label>';
  }
  var OPT = ' <em>(optional)</em>';
  function select(id, label, values, selected, texts) {
    return '<label>' + label + '<br><select id="' + id + '" class="ga-input">' +
      values.map(function (v, i) {
        return '<option value="' + yamwiEsc(v) + '"' + (v === selected ? ' selected' : '') + '>' +
               yamwiEsc(texts ? texts[i] : v) + '</option>';
      }).join('') + '</select></label>';
  }
  function widthSelect(id) { return select(id, 'Thickness', ['1','2','3','4','5','6'], '2'); }
  function check(id, label, on) {
    return '<label><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' + label + '</label>';
  }
  function grid2() { return '<div class="ga-grid2">' + Array.prototype.join.call(arguments, '') + '</div>'; }
  function checks() { return '<div class="ga-checks">' + Array.prototype.join.call(arguments, '') + '</div>'; }
  function fieldset(legend, color, body, extra) {
    extra = extra || {};
    return '<fieldset' + (extra.id ? ' id="' + extra.id + '"' : '') + (extra.hidden ? ' hidden' : '') +
           ' class="ga-fieldset ' + (extra.cls || '') + '">' +
           '<legend style="color:' + color + '">' + legend + '</legend>' + body + '</fieldset>';
  }
  function axisChecks(p) {
    return checks(check(p + '-grid', 'Grid', true), check(p + '-xaxis', 'x axis', true), check(p + '-yaxis', 'y axis', true));
  }

  /* ----- the four forms ----- */
  function form2D() {
    function curve(n, fname, fph, defColor) {
      return input('ga-2d-fx' + n, fname + ' = ' + (n === 1 ? '*' : ''), fph, { mono: true }) +
        grid2(input('ga-2d-xmin' + n, 'plot x min' + (n === 1 ? ' *' : ''), '-5'),
              input('ga-2d-xmax' + n, 'plot x max' + (n === 1 ? ' *' : ''), '5')) +
        input('ga-2d-key' + n, 'Label' + OPT, fname + '(x)=' + fph) +
        grid2(select('ga-2d-color' + n, 'Color', COLORS, defColor), widthSelect('ga-2d-width' + n));
    }
    return fieldset('Graph frame', '#1a4a6b',
        input('ga-2d-title', 'Title' + OPT, 'e.g. Compared curves') +
        grid2(input('ga-2d-xmin', 'frame x min *', '-5'), input('ga-2d-xmax', 'frame x max *', '5'),
              input('ga-2d-ymin', 'frame y min *', '-5'), input('ga-2d-ymax', 'frame y max *', '5'))) +
      fieldset('Curve 1', '#1a4a6b', curve(1, 'f', 'sin(x)', 'black')) +
      '<div style="margin-bottom:10px"><button type="button" id="ga-add-second-curve" class="ga-add-curve">➕ Add a 2nd curve</button></div>' +
      fieldset('Curve 2', '#2f5b1a', curve(2, 'g', 'cos(x)', 'red'),
               { id: 'ga-2d-second-curve', hidden: true, cls: 'ga-second' }) +
      fieldset('Options', '#1a4a6b', axisChecks('ga-2d'));
  }

  function formParam2D() {
    return fieldset('2D parametric frame', '#2f5b1a',
      input('ga-p-title', 'Title' + OPT, 'e.g. Circle') +
      grid2(input('ga-p-xmin', 'frame x min *', '-2'), input('ga-p-xmax', 'frame x max *', '2'),
            input('ga-p-ymin', 'frame y min *', '-2'), input('ga-p-ymax', 'frame y max *', '2')) +
      input('ga-p-fx', 'x(t) = *', 'cos(t)', { mono: true }) +
      input('ga-p-fy', 'y(t) = *', 'sin(t)', { mono: true }) +
      grid2(input('ga-p-var', 'Parameter', 't', { value: 't' }), input('ga-p-key', 'Label' + OPT, 'circle'),
            input('ga-p-tmin', 't min *', '0'), input('ga-p-tmax', 't max *', '2*%pi')) +
      grid2(select('ga-p-color', 'Color', COLORS, 'black'), widthSelect('ga-p-width')) +
      axisChecks('ga-p'));
  }

  function form3D() {
    return fieldset('3D graph', '#4a2870',
      input('ga-3d-title', 'Title' + OPT, 'e.g. 3D surface') +
      input('ga-3d-f', 'z = f(x,y) *', 'sin(sqrt(x^2+y^2))/sqrt(x^2+y^2)', { mono: true }) +
      grid2(input('ga-3d-xmin', 'x min *', '-6'), input('ga-3d-xmax', 'x max *', '6'),
            input('ga-3d-ymin', 'y min *', '-6'), input('ga-3d-ymax', 'y max *', '6')) +
      grid2(select('ga-3d-palette', 'Palette',
                   PALETTES.map(function (p) { return p[0]; }), PALETTES[0][0],
                   PALETTES.map(function (p) { return p[1]; })),
            input('ga-3d-nticks', 'nticks', '60', { value: '60' })) +
      checks(check('ga-3d-enhanced', 'surface_hide', true),
             check('ga-3d-enhanced3d', 'enhanced3d (palette on)', true)));
  }

  function formParam3D() {
    return fieldset('3D parametric curve', '#7a3c00',
      input('ga-p3-title', 'Title' + OPT, 'e.g. Helix') +
      input('ga-p3-fx', 'x(t) = *', 'cos(t)', { mono: true }) +
      input('ga-p3-fy', 'y(t) = *', 'sin(t)', { mono: true }) +
      input('ga-p3-fz', 'z(t) = *', 't/(2*%pi)', { mono: true }) +
      grid2(input('ga-p3-var', 'Parameter', 't', { value: 't' }), input('ga-p3-nticks', 'nticks', '200', { value: '200' }),
            input('ga-p3-tmin', 't min *', '0'), input('ga-p3-tmax', 't max *', '4*%pi')) +
      grid2(select('ga-p3-color', 'Color', COLORS_3D, 'blue'), widthSelect('ga-p3-width')),
      { cls: 'ga-orange' });
  }

  var FORMS = { '2d': form2D, 'param2d': formParam2D, '3d': form3D, 'param3d': formParam3D };

  /* ----- value readers ----- */
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function checked(id) { var el = document.getElementById(id); return !!(el && el.checked); }
  function $(id) { return document.getElementById(id); }

  function fail(missing) { return { ok: false, msg: 'Missing required fields: ' + missing.join(', ') }; }
  function done(lines) { lines.push(')$'); return { ok: true, code: lines.join('\n') }; }
  function axisLines(lines, p) {
    if (checked(p + '-grid'))  lines.push('  grid=true,');
    if (checked(p + '-xaxis')) lines.push('  xaxis=true,');
    if (checked(p + '-yaxis')) lines.push('  yaxis=true,');
  }

  /* ----- code generators ----- */
  function build2D() {
    var missing = [];
    [['ga-2d-xmin', 'frame x min'], ['ga-2d-xmax', 'frame x max'], ['ga-2d-ymin', 'frame y min'],
     ['ga-2d-ymax', 'frame y max'], ['ga-2d-fx1', 'Curve 1: f(x)'],
     ['ga-2d-xmin1', 'Curve 1: plot x min'], ['ga-2d-xmax1', 'Curve 1: plot x max']
    ].forEach(function (f) { if (!val(f[0])) missing.push(f[1]); });

    var second = !$('ga-2d-second-curve').hidden && val('ga-2d-fx2');
    if (second) {
      if (!val('ga-2d-xmin2')) missing.push('Curve 2: plot x min');
      if (!val('ga-2d-xmax2')) missing.push('Curve 2: plot x max');
    }
    if (missing.length) return fail(missing);

    function curve(n) {
      var c = ['color=' + val('ga-2d-color' + n), 'line_width=' + val('ga-2d-width' + n)];
      if (val('ga-2d-key' + n)) c.push('key="' + val('ga-2d-key' + n) + '"');
      c.push('explicit(' + val('ga-2d-fx' + n) + ',x,' + val('ga-2d-xmin' + n) + ',' + val('ga-2d-xmax' + n) + ')');
      return '  ' + c.join(',\n  ');
    }

    var lines = ['wxdraw2d('];
    if (val('ga-2d-title')) lines.push('  title="' + val('ga-2d-title') + '",');
    axisLines(lines, 'ga-2d');
    lines.push('  xrange=[' + val('ga-2d-xmin') + ',' + val('ga-2d-xmax') + '],');
    lines.push('  yrange=[' + val('ga-2d-ymin') + ',' + val('ga-2d-ymax') + '],');
    var curves = [curve(1)];
    if (second) curves.push(curve(2));
    lines.push(curves.join(',\n'));
    return done(lines);
  }

  function buildParam2D() {
    var missing = [];
    [['ga-p-xmin', 'frame x min'], ['ga-p-xmax', 'frame x max'], ['ga-p-ymin', 'frame y min'],
     ['ga-p-ymax', 'frame y max'], ['ga-p-fx', 'x(t)'], ['ga-p-fy', 'y(t)'],
     ['ga-p-tmin', 't min'], ['ga-p-tmax', 't max']
    ].forEach(function (f) { if (!val(f[0])) missing.push(f[1]); });
    if (missing.length) return fail(missing);

    var v = val('ga-p-var') || 't';
    var lines = ['wxdraw2d('];
    if (val('ga-p-title')) lines.push('  title="' + val('ga-p-title') + '",');
    axisLines(lines, 'ga-p');
    lines.push('  xrange=[' + val('ga-p-xmin') + ',' + val('ga-p-xmax') + '],');
    lines.push('  yrange=[' + val('ga-p-ymin') + ',' + val('ga-p-ymax') + '],');
    lines.push('  color=' + val('ga-p-color') + ',');
    lines.push('  line_width=' + val('ga-p-width') + ',');
    if (val('ga-p-key')) lines.push('  key="' + val('ga-p-key') + '",');
    lines.push('  parametric(' + val('ga-p-fx') + ',' + val('ga-p-fy') + ',' + v + ',' +
               val('ga-p-tmin') + ',' + val('ga-p-tmax') + ')');
    return done(lines);
  }

  function build3D() {
    var missing = [];
    [['ga-3d-f', 'z=f(x,y)'], ['ga-3d-xmin', 'x min'], ['ga-3d-xmax', 'x max'],
     ['ga-3d-ymin', 'y min'], ['ga-3d-ymax', 'y max']
    ].forEach(function (f) { if (!val(f[0])) missing.push(f[1]); });
    if (missing.length) return fail(missing);

    var lines = ['wxdraw3d('];
    if (checked('ga-3d-enhanced')) lines.push('  surface_hide=true,');
    if (val('ga-3d-title')) lines.push('  title="' + val('ga-3d-title') + '",');
    if (checked('ga-3d-enhanced3d')) {
      lines.push('  enhanced3d=true,');
      lines.push('  palette=' + val('ga-3d-palette') + ',');
    }
    lines.push('  nticks=' + (val('ga-3d-nticks') || '60') + ',');
    lines.push('  explicit(' + val('ga-3d-f') + ',x,' + val('ga-3d-xmin') + ',' + val('ga-3d-xmax') +
               ',y,' + val('ga-3d-ymin') + ',' + val('ga-3d-ymax') + ')');
    return done(lines);
  }

  function buildParam3D() {
    var missing = [];
    [['ga-p3-fx', 'x(t)'], ['ga-p3-fy', 'y(t)'], ['ga-p3-fz', 'z(t)'],
     ['ga-p3-tmin', 't min'], ['ga-p3-tmax', 't max']
    ].forEach(function (f) { if (!val(f[0])) missing.push(f[1]); });
    if (missing.length) return fail(missing);

    var lines = ['wxdraw3d('];
    if (val('ga-p3-title')) lines.push('  title="' + val('ga-p3-title') + '",');
    lines.push('  nticks=' + (val('ga-p3-nticks') || '200') + ',');
    lines.push('  color=' + (val('ga-p3-color') || 'blue') + ',');
    lines.push('  line_width=' + (val('ga-p3-width') || '2') + ',');
    lines.push('  parametric(' + val('ga-p3-fx') + ',' + val('ga-p3-fy') + ',' + val('ga-p3-fz') + ',' +
               (val('ga-p3-var') || 't') + ',' + val('ga-p3-tmin') + ',' + val('ga-p3-tmax') + ')');
    return done(lines);
  }

  var BUILDERS = { '2d': build2D, 'param2d': buildParam2D, '3d': build3D, 'param3d': buildParam3D };
  function buildCurrent() { return BUILDERS[current](); }

  /* ----- UI actions ----- */
  function showError(msg) {
    var err = $('ga-error');
    err.textContent = msg || '';
    err.classList.toggle('is-visible', !!msg);
  }

  function updatePreview() {
    var r = buildCurrent();
    var p = $('ga-preview');
    showError('');
    p.textContent = r.ok ? r.code : r.msg;
    p.classList.toggle('is-error', !r.ok);
  }

  function renderForm() {
    $('ga-title').textContent = TITLES[current][0];
    $('ga-subtitle').textContent = TITLES[current][1];
    var box = $('ga-form-container');
    box.innerHTML = FORMS[current]();
    box.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.addEventListener((el.type === 'checkbox' || el.tagName === 'SELECT') ? 'change' : 'input', updatePreview);
    });
    var addBtn = $('ga-add-second-curve');
    if (addBtn) addBtn.addEventListener('click', toggleSecondCurve);
    updatePreview();
  }

  function toggleSecondCurve() {
    var block = $('ga-2d-second-curve');
    block.hidden = !block.hidden;
    $('ga-add-second-curve').textContent = block.hidden ? '➕ Add a 2nd curve' : '➖ Remove the 2nd curve';
    updatePreview();
  }

  function open(type) {
    current = type || '2d';
    renderForm();
    var panel = $('ga-panel');
    panel.classList.add('is-visible');
    $('ga-overlay').classList.add('is-visible');
    panel.getBoundingClientRect();            // force reflow so the slide-in animates
    panel.classList.add('is-open');
  }

  function close() {
    $('ga-panel').classList.remove('is-open');
    setTimeout(function () {
      $('ga-panel').classList.remove('is-visible');
      $('ga-overlay').classList.remove('is-visible');
    }, 290);
  }

  function insert() {
    var r = buildCurrent();
    if (!r.ok) { showError(r.msg); return; }
    var ta = $('max');
    if (!ta) { showError('Editor not found (textarea#max).'); return; }
    var nl = (ta.value === '' || ta.value.endsWith('\n')) ? '' : '\n';
    ta.value += nl + r.code;
    ta.dispatchEvent(new Event('input'));
    ta.focus();
    ta.scrollTop = ta.scrollHeight;
    close();
  }

  function copy() {
    var r = buildCurrent();
    if (!r.ok) { showError(r.msg); return; }
    var btn = $('ga-copy-btn');
    navigator.clipboard.writeText(r.code).then(function () {
      var old = btn.textContent;
      btn.textContent = '✅ Copied!';
      setTimeout(function () { btn.textContent = old; }, 1500);
    }).catch(function () { showError('Unable to copy to the clipboard.'); });
  }

  function reset() { renderForm(); showError(''); }

  /* ----- static skeleton of the panel ----- */
  function init() {
    var btnHost = $('yamwi-graph-buttons');
    var panelHost = $('yamwi-graph-assistant');
    if (!btnHost || !panelHost) return;

    btnHost.innerHTML = BUTTONS.map(function (b) {
      return '<button type="button" class="ga-open-btn ' + b[1] + '" data-type="' + b[0] +
             '" title="' + b[3] + '">' + b[2] + '</button>';
    }).join('');
    btnHost.addEventListener('click', function (e) {
      var b = e.target.closest('.ga-open-btn');
      if (b) open(b.dataset.type);
    });

    panelHost.innerHTML =
      '<div id="ga-overlay" class="ga-overlay"></div>' +
      '<div id="ga-panel" class="ga-panel">' +
        '<div class="ga-header"><strong id="ga-title" class="ga-title">Graph assistant</strong>' +
          '<button type="button" id="ga-close" class="ga-close" title="Close">✕</button></div>' +
        '<div id="ga-subtitle" class="ga-subtitle">Generates wxMaxima code to insert into the editor.</div>' +
        '<div id="ga-form-container"></div>' +
        '<div class="ga-preview-box"><div class="ga-preview-title">Generated code preview:</div>' +
          '<pre id="ga-preview" class="ga-preview">Fill in the form...</pre></div>' +
        '<div class="ga-actions">' +
          '<button type="button" id="ga-insert-btn" class="ga-btn-insert">✅ Insert into editor</button>' +
          '<button type="button" id="ga-copy-btn" class="ga-btn-copy">📋 Copy</button>' +
          '<button type="button" id="ga-reset-btn" class="ga-btn-reset">🔄 Reset</button></div>' +
        '<div id="ga-error" class="ga-error"></div>' +
      '</div>';

    $('ga-overlay').addEventListener('click', close);
    $('ga-close').addEventListener('click', close);
    $('ga-insert-btn').addEventListener('click', insert);
    $('ga-copy-btn').addEventListener('click', copy);
    $('ga-reset-btn').addEventListener('click', reset);
  }

  return { init: init, open: open, close: close };
})();

document.addEventListener('DOMContentLoaded', function () {
  YamwiHistory.init();
  YamwiGraphAssistant.init();
});
