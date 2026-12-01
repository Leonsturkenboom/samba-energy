/* ========================================
   Optie B: klantverhaal als slider (zoals NOS-shorthand).
   Elke slide vult het scherm en klikt vast; het beeld erachter blijft staan
   en wisselt per stap: een foto, het fabriekje (plant.js) of de grafiek.

   <section class="slide" data-state="aansluiting" data-photo="gevel" data-title="...">
   ======================================== */
(function () {
    var P = window.SambaPlant;
    var Plant = P.Plant, STATES = P.STATES, graphSVG = P.graphSVG, playGraph = P.playGraph;

    /* ---------- De slider ---------- */
    function init() {
        var stage = document.querySelector('.stage');
        var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
        if (!stage || !slides.length) return;
        var art = stage.querySelector('.stage-art'), graph = stage.querySelector('.stage-graph');
        var plant = new Plant(art);
        graph.innerHTML = graphSVG();
        var photos = {};
        Array.prototype.forEach.call(stage.querySelectorAll('.stage-photo'), function (p) { photos[p.getAttribute('data-photo')] = p; });
        function loadPhoto(key) {
            var p = photos[key]; if (!p) return;
            var img = p.querySelector('img');
            if (img && !img.getAttribute('src')) img.setAttribute('src', img.getAttribute('data-src'));
        }

        /* stippen aan de zijkant */
        var dots = document.querySelector('.sl-dots');
        slides.forEach(function (s, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('aria-label', 'Naar ' + (s.getAttribute('data-title') || ('slide ' + (i + 1))));
            b.addEventListener('click', function () { go(i); });
            dots.appendChild(b);
        });
        var dotEls = Array.prototype.slice.call(dots.children);
        var bar = document.querySelector('.st-progress');
        var nextBtn = document.querySelector('.sl-next');
        var NAV = 64, cur = -1;

        function go(i) {
            i = Math.max(0, Math.min(slides.length - 1, i));
            var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: slides[i].offsetTop - NAV, behavior: reduce ? 'auto' : 'smooth' });
        }
        function activate(i) {
            if (i === cur) return;
            cur = i;
            var s = slides[i], st = s.getAttribute('data-state') || '', ph = s.getAttribute('data-photo') || '';
            slides.forEach(function (x, j) { x.classList.toggle('is-active', j === i); });
            dotEls.forEach(function (d, j) { d.classList.toggle('is-on', j === i); if (j === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
            if (bar) bar.style.width = (slides.length > 1 ? i / (slides.length - 1) * 100 : 100) + '%';
            if (nextBtn) nextBtn.classList.toggle('is-hidden', i === slides.length - 1);
            /* foto, fabriek of grafiek */
            for (var j = i; j < Math.min(slides.length, i + 3); j++) loadPhoto(slides[j].getAttribute('data-photo'));
            Object.keys(photos).forEach(function (k) { photos[k].classList.toggle('is-on', k === ph); });
            var isGraph = st === 'piek', isPlant = !!STATES[st];
            stage.classList.toggle('show-art', isPlant);
            stage.classList.toggle('show-graph', isGraph);
            stage.classList.toggle('show-photo', !!ph);
            if (isPlant) plant.set(st);
            if (isGraph) playGraph(graph);
        }
        function current() {
            var y = window.scrollY + NAV, best = 0, bd = Infinity;
            slides.forEach(function (s, i) { var d = Math.abs(s.offsetTop - y); if (d < bd) { bd = d; best = i; } });
            return best;
        }
        var ticking = false;
        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () { ticking = false; activate(current()); });
        }, { passive: true });
        window.addEventListener('resize', function () { activate(current()); });
        document.addEventListener('keydown', function (e) {
            if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
            var k = e.key;
            if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) { e.preventDefault(); go(cur + 1); }
            else if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey)) { e.preventDefault(); go(cur - 1); }
            else if (k === 'Home') { e.preventDefault(); go(0); }
            else if (k === 'End') { e.preventDefault(); go(slides.length - 1); }
        });
        if (nextBtn) nextBtn.addEventListener('click', function () { go(cur + 1); });
        activate(current());
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
