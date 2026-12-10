(function () {
    var API_BASE = 'https://techbliss.in/blog/wp-json/wp/v2/posts?_embed';

    function stripHtml(html) {
        var tmp = document.createElement('div');
        tmp.innerHTML = html;
        return (tmp.textContent || tmp.innerText || '').trim();
    }

    function formatDate(iso) {
        var d = new Date(iso);
        return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    function featuredImage(post) {
        try {
            return post._embedded['wp:featuredmedia'][0].source_url;
        } catch (e) {
            return null;
        }
    }

    function authorName(post) {
        try {
            return post._embedded.author[0].name;
        } catch (e) {
            return 'TechBliss Team';
        }
    }

    function fillCard(card, post) {
        var img = card.querySelector('.blog-img img');
        var titleLink = card.querySelector('.box-title a');
        var excerpt = card.querySelector('.blog-text');
        var dateLink = card.querySelector('.blog-meta a');
        var commentsLink = card.querySelectorAll('.blog-meta a')[1];
        var authorLink = card.querySelector('.blog-bottom .author');
        var readMore = card.querySelector('.blog-bottom .line-btn');

        var link = post.link;
        var title = stripHtml(post.title.rendered);
        var thumb = featuredImage(post);

        if (img && thumb) { img.src = thumb; img.alt = title + ' blog image'; }
        if (titleLink) { titleLink.href = link; titleLink.textContent = title; titleLink.target = '_blank'; titleLink.rel = 'noopener'; }
        if (excerpt) { excerpt.textContent = stripHtml(post.excerpt.rendered).slice(0, 110) + '…'; }
        if (dateLink) { dateLink.href = link; dateLink.target = '_blank'; dateLink.rel = 'noopener'; dateLink.innerHTML = '<i class="fal fa-calendar-days"></i>' + formatDate(post.date); }
        if (commentsLink) { commentsLink.style.display = 'none'; }
        if (authorLink) {
            authorLink.href = link;
            authorLink.target = '_blank';
            authorLink.rel = 'noopener';
            authorLink.textContent = 'By ' + authorName(post);
        }
        if (readMore) { readMore.href = link; readMore.target = '_blank'; readMore.rel = 'noopener'; }
    }

    function refreshSwipers() {
        document.querySelectorAll('.swiper').forEach(function (el) {
            if (el.swiper && typeof el.swiper.update === 'function') el.swiper.update();
        });
    }

    function load() {
        var cards = document.querySelectorAll('.blog-card');
        if (!cards.length) return;

        fetch(API_BASE + '&per_page=' + cards.length)
            .then(function (res) { if (!res.ok) throw new Error('bad response'); return res.json(); })
            .then(function (posts) {
                if (!posts.length) return;
                cards.forEach(function (card, i) {
                    var post = posts[i % posts.length];
                    fillCard(card, post);
                });
                refreshSwipers();
            })
            .catch(function () { /* keep static fallback markup already in the page */ });
    }

    if ('requestIdleCallback' in window) {
        window.addEventListener('load', function () {
            requestIdleCallback(load, { timeout: 3000 });
        });
    } else {
        window.addEventListener('load', load);
    }
})();
