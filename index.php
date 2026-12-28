<!doctype html>
<html lang="en-US">

<head>
  <meta http-equiv="content-type" content="text/html; charset=UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="stylesheet" media="all" href="style.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/default.min.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/languages/maxima.min.js"></script>
  <script src="yamwi.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.9.2/html2pdf.bundle.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.1/MathJax.js?config=TeX-AMS_HTML"></script>
  <title>Maxima on line</title>
</head>




<body>

<h1><a id='index' href="index.php" class="homepage"><i>Maxima Online</i></a></h1>
<p class="small-right">Help: 
<a href="help/help_es.html" target="_blank">Español</a>, 
<a href="help/help_en.html" target="_blank">English</a>
<a href="help/help_gl.html" target="_blank">Galego</a>
<br>
<span id="yamwi-history"></span>
</p>

<div class="menu-row">

<select id="menu-simplify" class="cmd-menu">
<option value="">Simplify...</option>
<option value="expand((x+1)^2);">Expand</option>
<option value="factor(x^3-1);">Factor</option>
<option value="gfactor(x^2+1);">Complex factorization </option>
<option value="ratsimp((x^2-1)/(x-1));">Simplify fraction</option>
<option value="trigsimp(cos(x)^2+sin(x)^2);">Simplify trig</option>
<option value="radcan(sqrt(8)+log(16));">Simplify log/roots</option>
<option value="trigexpand(sin(x+y));">Expand trig</option>
<option value="fullratsimp((x^3-1)/(x^2-1));">Full simplify</option>
<option value="num((x^2-1)/(x+1));">Numerator</option>
<option value="denom((x^2-1)/(x+1));">Denominator</option>
<option value="rectform(3*exp(%pi*%i/3));">Cartesian form</option>
<option value="polarform(1+%i);">Polar form</option>
</select>

<select id="menu-solve" class="cmd-menu">
<option value="">Solve...</option>
<option value="solve(x^2-4=0,x);">Solve equation</option>
<option value="find_root(sin(x),x,3,4);">Num. solve</option>
<option value="realroots(x^3-x-1);">Real roots poly</option>
<option value="allroots(x^3-1);">All roots poly</option>
<option value="linsolve([x+y=5,3*x-y=1],[x,y]);">Linear system</option>
<option value="algsys([x^2+y=5,x*y=2],[x,y]);">Solve system</option>
<option value="subst(a+b,x,x^2);">Substitution</option>
<option value="ode2('diff(y,x)-y=x^2,y,x);">First-Order ODE</option>
<option value="ic1(ode2('diff(y,x)-y=2,y,x),x=0,y=1);">First-Order ODE IVP</option>
<option value="ode2('diff(y,x,2)+y=0,y,x);">Second-Order ODE</option>
<option value="ic2(ode2('diff(y,x,2)+y=0,y,x),x=0,y=1,'diff(y,x)=1);">Second-Order ODE IVP</option>
</select>

<select id="menu-deriv" class="cmd-menu">
<option value="">Calculus...</option>
<option value="diff(x^3+2*x,x);">Derivative</option>
<option value="diff(x^2*exp(-x),x,3);">n-th Derivative</option>
<option value="integrate(x^2+log(x),x);">Integral</option>
<option value="integrate((x^2-3*x+1)/(x^2+1),x,0,1);">Definite Integral</option>
<option value="risch(x^2*exp(x^2),x);">Risch</option>
<option value="romberg(sin(x)+x^2,x,0,%pi);">Romberg</option>
<option value="f(x):=x+sin(x);">Define f(x)</option>
</select>


<select id="menu-ana" class="cmd-menu">
<option value="">Analysis...</option>
<option value="limit(sin(x)/x,x,0);">Limit</option>
<option value="sum(1/i^2,i,1,inf),simpsum;">Sum</option>
<option value="product(k/(k^2+1),k,1,10);">Product</option>
<option value="partfrac((x^3+5*x-5)/(x^2-1),x);">Partial fractions</option>
<option value="taylor(log(1+x),x,0,5);">Taylor series</option>
<option value="gcd(2356,128);">GCD</option>
</select>


<select id="menu-plot" class="cmd-menu">
<option value="">Plot...</option>
<option value="draw2d(grid=true,xaxis=true,yaxis=true,xrange=[-5,5],yrange=[-2,12],color=black,line_width=1,explicit(sin(x)*x^3,x,-5,5));">2D curve</option>
<option value="draw2d(parametric(cos(t),sin(t),t,0,2*%pi),xrange=[-1.5,1.5],yrange=[-1.5,1.5],grid=true,xaxis=true,yaxis=true,line_width=1);">2D parametric</option>
<option value="draw2d(grid=true,line_width=2,color=red,implicit(x^3-3*x*y^2-1=0,x,-2,2,y,-2,2),grid=true,xaxis=true,yaxis=true);">2D implicit</option>
<option value="draw3d(surface_hide=true,palette=[blue,cyan,green,yellow,orange,red],explicit(sin(sqrt(x^2+y^2))/(sqrt(x^2+y^2)),x,-6,6,y,-6,6));">3D surface</option>
<option value="draw3d(surface_hide=true,parametric_surface((2-0.2*cos(phi))*sin(theta),(2-0.2*cos(phi))*cos(theta),0.2*sin(phi),phi,0,2*%pi,theta,0,2*%pi));">3D parametric surface</option>
<option value="draw3d(nticks=200,parametric((2-0.5*cos(t))*sin(t/4),(2-0.5*cos(t))*cos(t/4),0.5*sin(t),t,0,8*%pi)); ">3D parametric curve</option>
<option value="draw2d(grid=true,xrange=[-10,10],yrange=[-5,10],point_type=7,points([[-3,1],[2,5]]));">Plot points</option>
<option value="draw2d(xrange=[-10,10],yrange=[-5,10],point_type=5,points_joined = true,points([[-3,1],[2,5],[5,-2],[-3,1]]));">Plot lines</option>
<option value="draw_movie(lambda([param],
        draw2d(explicit(sin(x)+param,x,-%pi,%pi),yrange=[-2,2])),
        makelist(param/30,param,-30,30));">Animation</option>
</select>

<select id="menu-matrix" class="cmd-menu">
<option value="">Matrix...</option>
<option value="M:matrix([2,1,0],[1,0,1],[0,1,4]);">Define matrix</option>
<option value="invert(matrix([2,1,0],[1,0,1],[0,1,4]));">Inverse</option>
<option value="transpose(matrix([-2,1,5],[1,8,4],[0,1,4]));">Transpose</option>
<option value="matrix([1,2],[3,4]).matrix([-1,5],[0,8]);">Multiply</option>
<option value="determinant(matrix([2,1,0],[1,0,1],[0,1,4]));">Determinant</option>
<option value="expand(charpoly(matrix([2,1,0],[1,0,1],[0,1,4]),x)); ">Characteristic Polynomial</option>
<option value="eigenvalues(matrix([6,-11,6],[1,0,0],[0,1,0]));">Eigenvalues</option>
<option value="eigenvectors(matrix([6,-11,6],[1,0,0],[0,1,0]));">Eigenvectors</option>
</select>

<span id="yamwi-graph-buttons"></span>


</div>

<hr>


<?php
include('yamwi.php');

$default_code =
   "expand((x-2)^3*(x+1/3)^2);\n".
   "solve(x^2-x+2=0);\n".
   "invert(matrix([2,3,1], [a,0,0], [1,4,8]));\n".
   "integrate(x * sin(x), x);\n".
   "draw3d(explicit(x^2+y^2,x,-1,1,y,-1,1));\n".
   "plot2d(exp(-x)*sin(x),[x,0,2*%pi]);";

start($default_code);
?>


<hr>

<button id="btn-pdf">Save as PDF</button>
<script>
document.getElementById('btn-pdf').addEventListener('click', function () {

    const hidden = document.querySelectorAll(
        '#maxima-output td[style*="display:none"], ' +
        '#maxima-output td[style*="display: none"]'
    );

    hidden.forEach(el => {
        el.dataset.printHidden = el.style.display;
        el.style.setProperty('display', 'none', 'important');
    });

    const visible = document.querySelectorAll(
        '#maxima-output td[style*="display:flex"], ' +
        '#maxima-output td[style*="display: flex"], ' +
        '#maxima-output td[style*="display:block"], ' +
        '#maxima-output td[style*="display: block"]'
    );
    visible.forEach(el => {
        el.dataset.printOldStyle = el.getAttribute('style');
        el.style.setProperty('width', '100%', 'important');
        el.style.setProperty('max-width', '100%', 'important');
        el.style.setProperty('display', 'block', 'important');
    });

    const table = document.getElementById('maxima-output');
    if (table) {
        table.dataset.printOldStyle = table.getAttribute('style') || '';
        table.style.setProperty('table-layout', 'fixed', 'important');
        table.style.setProperty('width', '100%', 'important');
    }

    window.print();

    setTimeout(function () {
        hidden.forEach(el => {
            el.style.display = el.dataset.printHidden || '';
            delete el.dataset.printHidden;
        });
        visible.forEach(el => {
            if (el.dataset.printOldStyle !== undefined) {
                el.setAttribute('style', el.dataset.printOldStyle);
                delete el.dataset.printOldStyle;
            }
        });
        if (table && table.dataset.printOldStyle !== undefined) {
            table.setAttribute('style', table.dataset.printOldStyle);
            delete table.dataset.printOldStyle;
        }
    }, 1000);
});
</script>
  

<button id="saveBtn">Save commands (.mac)</button>
<script>
// Fonction pour sauvegarder le contenu de la textarea "max"
document.getElementById("saveBtn").addEventListener("click", function() {
    var textarea = document.getElementById("max");
    if (!textarea) {
        alert("Text area 'max' not found!");
        return;
    }
    var contenu = textarea.value;
    var blob = new Blob([contenu], {type: "text/plain"});
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "yamwi_commandes.mac";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
});
</script>

<button id="loadFileBtn">Load commands (.mac)</button>
<input type="file" id="fileInput" accept=".mac" style="display:none">

<script>
const loadFileBtn = document.getElementById('loadFileBtn');
const fileInput = document.getElementById('fileInput');
const textarea = document.getElementById('max');  // utilise la textarea unique

loadFileBtn.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      textarea.value = e.target.result;  // Remplace le contenu existant
    };
    reader.readAsText(file);
  }
});
</script>

<button id="saveBatchBtn">Save batch for wxmaxima (.mac)</button>
<script>
// Fonction pour sauvegarder le contenu modifié de la textarea "max"
document.getElementById("saveBatchBtn").addEventListener("click", function() {
    var textarea = document.getElementById("max");
    if (!textarea) {
        alert("Text area 'max' not found!");
        return;
    }
    var contenu = textarea.value;
    var lignes = contenu.split('\n');
    for (var i = 0; i < lignes.length; i++) {
        // Remplacer toute commande en début de ligne commençant par 'plot' par 'wxplot'
        lignes[i] = lignes[i].replace(/^plot/, 'wxplot');
        // Remplacer toute commande en début de ligne commençant par 'draw' par 'wxdraw'
        lignes[i] = lignes[i].replace(/^draw/, 'wxdraw');
    }
    var contenuModifie = lignes.join('\n');
    var blob = new Blob([contenuModifie], {type: "text/plain"});
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "batch-wxmaxima.mac";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
});
</script>

<button id="loadWxmBtn">Import wxm file (.wxm)</button>
<input type="file" id="fileInputWxm" accept=".wxm" style="display:none">

<script>
const loadWxmBtn = document.getElementById('loadWxmBtn');
const fileInputWxm = document.getElementById('fileInputWxm');

loadWxmBtn.addEventListener('click', () => {
  fileInputWxm.click();
});

fileInputWxm.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const raw = e.target.result;
      const extracted = extractWxmCommands(raw);
      textarea.value = extracted;
    };
    reader.readAsText(file);
  }
});

function extractWxmCommands(text) {
  const lines = text.split('\n');
  let inside = false;
  const commandLines = [];

  for (let line of lines) {
    // Détection début de bloc input
    if (/\/\*\s*\[wxMaxima:\s*input\s+start\s*\]/.test(line)) {
      inside = true;
      continue;
    }
    // Détection fin de bloc input
    if (/\/\*\s*\[wxMaxima:\s*input\s+end\s*\]/.test(line)) {
      inside = false;
      continue;
    }
    // Collecte uniquement les lignes dans un bloc input
    if (inside) {
      commandLines.push(line);
    }
  }

  // Reconstitue le texte, supprime les commentaires /* ... */ sur une même ligne
  // et les lignes vides
  let result = commandLines
    .map(line => line.replace(/\/\*.*?\*\//g, ''))  // supprime les /* ... */ inline
    .map(line => line.trimEnd())
    .filter(line => line.trim() !== '')              // supprime les lignes vides
    .join('\n');

  return result;
}
</script>

<button id="loadWxmxBtn">Import wxmw file (.wxmx)</button>
<input type="file" id="fileInputWxmx" accept=".wxmx" style="display:none">

<script>
const loadWxmxBtn = document.getElementById('loadWxmxBtn');
const fileInputWxmx = document.getElementById('fileInputWxmx');

loadWxmxBtn.addEventListener('click', () => {
  fileInputWxmx.click();
});

fileInputWxmx.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async function(e) {
    try {
      // Décompression du fichier wxmx (ZIP)
      const zip = await JSZip.loadAsync(e.target.result);

      // Extraction de content.xml
      const contentFile = zip.file('content.xml');
      if (!contentFile) {
        alert('content.xml not found in the .wxmx file');
        return;
      }
      const xmlText = await contentFile.async('string');

      // Parse XML et extraction des commandes
      const commands = extractWxmxCommands(xmlText);
      textarea.value = commands;

    } catch (err) {
      alert('Error while reading the .wxmx file: ' + err.message);
    }
  };
  reader.readAsArrayBuffer(file);  // JSZip nécessite ArrayBuffer
});

function extractWxmxCommands(xmlText) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');

  // Récupère toutes les balises <line> dans les blocs <input>
  const inputBlocks = doc.querySelectorAll('cell[type="code"] input line');

  const lines = [];
  inputBlocks.forEach(lineNode => {
    let content = lineNode.textContent;

    // &#010; = \n encodé dans le XML (cellules multi-lignes comme les matrices)
    content = content.replace(/\n/g, '\n');  // déjà converti par textContent

    // Découpe en sous-lignes si la cellule contenait des \n (matrices, etc.)
    const subLines = content.split('\n');
    subLines.forEach(subLine => {
      const trimmed = subLine.trimEnd();
      if (trimmed.trim() !== '') {
        lines.push(trimmed);
      }
    });
  });

  return lines.join('\n');
}
</script>

<button onclick="window.scrollTo({top: 0, behavior: 'smooth'});">Back to top</button>


<p class="small-left"><a href="https://github.com/leo-butler/yamwi/" target = "_blank">Yamwi Source</a>
<?php
if ($git_info === '') { $git_info=`git rev-parse HEAD`; };
echo '<br><span id="yamwi-version">Yamwi version: <a href=https://github.com/leo-butler/yamwi/commits/'.$git_info.'>'.$git_info.'</a></span>';
?>
<a class='validation' href='#' onclick="this.href='https://validator.w3.org/check?uri='+encodeURIComponent(location.href); return true;">Validate</a>
</p>


<div id="yamwi-graph-assistant"></div>


</body>
</html>