(function () {
    var ROW_ID = 'latest-blog-row';
    var API = 'https://techbliss.in/blog/wp-json/wp/v2/posts?per_page=3&_embed';

    function stripHtml(html) {
        var tmp = document.createElement('div');
        tmp.innerHTML = html;
        return (tmp.textContent || tmp.innerText || '').trim();
    }

    function formatDate(iso) {
        var d = new Date(iso);
        return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }

    function featuredImage(post) {
        try {
            return post._embedded['wp:featuredmedia'][0].source_url;
        } catch (e) {
            return 'assets/img/blog/home-blog-1.png';
        }
    }

    function authorName(post) {
        try {
            return post._embedded.author[0].name;
        } catch (e) {
            return 'TechBliss Team';
        }
    }

    function cardHtml(post, isPrimary) {
        var title = stripHtml(post.title.rendered);
        var excerpt = stripHtml(post.excerpt.rendered).slice(0, 140) + '…';
        var img = featuredImage(post);
        var author = authorName(post);
        var date = formatDate(post.date);
        var link = post.link;

        var excerptBlock = isPrimary
            ? '<p class="blog-text">' + excerpt + '</p>'
            : '';

        return (
            '<div class="blog-img">' +
                '<img loading="lazy" decoding="async" src="' + img + '" alt="' + title + ' blog image" />' +
            '</div>' +
            '<div class="blog-content">' +
                '<h3 class="box-title"><a href="' + link + '" target="_blank" rel="noopener">' + title + '</a></h3>' +
                excerptBlock +
                '<a href="' + link + '" class="line-btn" target="_blank" rel="noopener">Learn More <i class="fa-regular fa-arrow-right"></i></a>' +
                '<hr class="blog-line" />' +
                '<div class="blog-meta">' +
                    '<a href="' + link + '" target="_blank" rel="noopener"><i class="far fa-calendar"></i> ' + date + '</a>' +
                    '<span class="author"><i class="far fa-user"></i> ' + author + '</span>' +
                '</div>' +
            '</div>'
        );
    }

    function render(posts) {
        var row = document.getElementById(ROW_ID);
        if (!row || !posts.length) return;

        var primary = posts[0];
        var rest = posts.slice(1, 3);

        var html =
            '<div class="col-xl-6"><div class="blog-grid">' + cardHtml(primary, true) + '</div></div>' +
            '<div class="col-xl-6">' +
            rest.map(function (p, i) {
                return '<div class="blog-grid style2' + (i > 0 ? ' mt-30' : '') + '">' + cardHtml(p, false) + '</div>';
            }).join('') +
            '</div>';

        row.innerHTML = html;
    }

    function load() {
        fetch(API)
            .then(function (res) { if (!res.ok) throw new Error('bad response'); return res.json(); })
            .then(render)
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
