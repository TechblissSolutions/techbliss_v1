(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    function init() {
        var hero = document.getElementById('hero');
        if (!hero) return;
        var shapes = hero.querySelectorAll('.hero19-shape');
        if (!shapes.length) return;

        var targetX = 0, targetY = 0, raf = null;

        function apply() {
            raf = null;
            shapes.forEach(function (el) {
                var depth = parseFloat(el.getAttribute('data-depth')) || 20;
                var x = targetX * depth;
                var y = targetY * depth;
                el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
            });
        }

        hero.addEventListener('mousemove', function (e) {
            var rect = hero.getBoundingClientRect();
            targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            if (!raf) raf = requestAnimationFrame(apply);
        });

        hero.addEventListener('mouseleave', function () {
            targetX = 0;
            targetY = 0;
            if (!raf) raf = requestAnimationFrame(apply);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
