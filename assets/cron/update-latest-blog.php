<?php
/**
 * Rewrites the static blog fallback markup in index.html and the blog-card
 * carousels (social-media.html, branding.html, ad-campaign.html) with the
 * real latest WordPress posts, fetched server-side.
 *
 * WHY THIS EXISTS: index.html/social-media.html/branding.html/ad-campaign.html
 * ship with real post content baked directly into the static HTML (not just
 * a loading spinner), so a page-load and a bot fetch both see fresh content
 * immediately. assets/js/latest-blog.js and latest-blog-carousel.js *also*
 * refresh this client-side for anyone with JS on, but most non-browser
 * crawlers (AI answer-engine bots especially) never run that JS — this
 * script is what keeps the HTML *they* see from going stale, instead of
 * relying on client-side JS that such crawlers will never execute.
 *
 * TWO WAYS THIS RUNS, TOGETHER (this is the point — event-driven with a
 * polling safety net, not either/or):
 *
 * 1. WEBHOOK (instant): the WordPress mu-plugin at
 *    wordpress-mu-plugin/techbliss-blog-webhook.php fires an HTTP request to
 *    this file the moment a post is published, e.g.:
 *      https://techbliss.in/assets/cron/update-latest-blog.php?token=SECRET
 *    Swap WEBHOOK_TOKEN below for your own secret and use the same value in
 *    the mu-plugin.
 *
 * 2. CRON (safety net): cPanel > Cron Jobs, every few hours, in case the
 *    webhook is ever missed (WordPress down, network blip, etc.):
 *      php -q /home/USERNAME/public_html/assets/cron/update-latest-blog.php
 *    (swap /home/USERNAME/public_html for your actual document root)
 */

const WEBHOOK_TOKEN = 'xa8SeIV9v4DQoh7_4qPD7ULK9GEc0Hq9LPJbDB24AXg'; // change this, keep it secret

$isCli = php_sapi_name() === 'cli';
if (!$isCli) {
    $suppliedToken = $_GET['token'] ?? '';
    if (!hash_equals(WEBHOOK_TOKEN, $suppliedToken)) {
        http_response_code(403);
        exit('Forbidden.');
    }
    header('Content-Type: text/plain');
}

$ROOT = dirname(__DIR__, 2); // about.html/about.html (site root)
$API_BASE = 'https://techbliss.in/blog/wp-json/wp/v2/posts?_embed';
$LOG_FILE = __DIR__ . '/update-latest-blog.log';

function log_line($msg) {
    global $LOG_FILE;
    file_put_contents($LOG_FILE, '[' . date('Y-m-d H:i:s') . "] $msg\n", FILE_APPEND);
}

function fetch_posts($count) {
    global $API_BASE;
    $ch = curl_init($API_BASE . '&per_page=' . $count);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_USERAGENT => 'TechBliss-Static-Rebuild/1.0',
        CURLOPT_SSL_VERIFYPEER => true,
    ]);
    $body = curl_exec($ch);
    $err = curl_error($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($body === false || $code !== 200) {
        log_line("fetch failed: http=$code curl_err=$err");
        return null;
    }
    $posts = json_decode($body, true);
    if (!is_array($posts) || count($posts) === 0) {
        log_line('fetch returned no posts');
        return null;
    }
    return $posts;
}

function h($s) {
    return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
}

function strip_html($html) {
    return trim(html_entity_decode(strip_tags($html), ENT_QUOTES, 'UTF-8'));
}

function featured_image($post) {
    if (!empty($post['_embedded']['wp:featuredmedia'][0]['source_url'])) {
        return $post['_embedded']['wp:featuredmedia'][0]['source_url'];
    }
    return null;
}

function author_name($post) {
    if (!empty($post['_embedded']['author'][0]['name'])) {
        return $post['_embedded']['author'][0]['name'];
    }
    return 'TechBliss Team';
}

function format_date_long($iso) {
    $ts = strtotime($iso);
    return $ts ? date('F j, Y', $ts) : '';
}

function format_date_short($iso) {
    $ts = strtotime($iso);
    return $ts ? date('d M, Y', $ts) : '';
}

/**
 * Replace the inner HTML of the first element matching `<tag ...id="$id"...>`
 * (or the first `class="$matchClass"` block if $id is null), by depth-counting
 * div nesting rather than a fragile single regex — safe against nested <div>s.
 */
function replace_container_by_id($html, $id, $newInner) {
    $needle = 'id="' . $id . '"';
    $tagStart = strpos($html, $needle);
    if ($tagStart === false) return [$html, false];

    $openTagStart = strrpos(substr($html, 0, $tagStart), '<div');
    $openTagEnd = strpos($html, '>', $tagStart) + 1;

    $depth = 1;
    $pos = $openTagEnd;
    $len = strlen($html);
    while ($depth > 0 && $pos < $len) {
        $nextOpen = strpos($html, '<div', $pos);
        $nextClose = strpos($html, '</div>', $pos);
        if ($nextClose === false) break;
        if ($nextOpen !== false && $nextOpen < $nextClose) {
            $depth++;
            $pos = $nextOpen + 4;
        } else {
            $depth--;
            $pos = $nextClose + 6;
            if ($depth === 0) {
                $closeStart = $nextClose;
                $before = substr($html, 0, $openTagEnd);
                $after = substr($html, $closeStart);
                return [$before . "\n" . $newInner . "\n" . $after, true];
            }
        }
    }
    return [$html, false];
}

/**
 * Replace the inner content of the Nth `<div class="blog-card">...</div>`
 * block (0-indexed), same depth-counting approach.
 */
function replace_nth_blog_card($html, $n, $newInner) {
    $needle = 'class="blog-card"';
    $searchFrom = 0;
    $found = 0;
    while (true) {
        $tagStart = strpos($html, $needle, $searchFrom);
        if ($tagStart === false) return [$html, false];
        if ($found === $n) break;
        $found++;
        $searchFrom = $tagStart + strlen($needle);
    }

    $openTagEnd = strpos($html, '>', $tagStart) + 1;
    $depth = 1;
    $pos = $openTagEnd;
    $len = strlen($html);
    while ($depth > 0 && $pos < $len) {
        $nextOpen = strpos($html, '<div', $pos);
        $nextClose = strpos($html, '</div>', $pos);
        if ($nextClose === false) break;
        if ($nextOpen !== false && $nextOpen < $nextClose) {
            $depth++;
            $pos = $nextOpen + 4;
        } else {
            $depth--;
            $pos = $nextClose + 6;
            if ($depth === 0) {
                $before = substr($html, 0, $openTagEnd);
                $after = substr($html, $nextClose);
                return [$before . "\n" . $newInner . "\n" . $after, true];
            }
        }
    }
    return [$html, false];
}

/* ---------- index.html: #latest-blog-row (top 3 posts) ---------- */
function build_index_card($post, $isPrimary) {
    $title = h(strip_html($post['title']['rendered']));
    $excerptRaw = strip_html($post['excerpt']['rendered']);
    $excerpt = h(mb_substr($excerptRaw, 0, 140) . '…');
    $img = featured_image($post) ?: 'assets/img/blog/home-blog-1.png';
    $author = h(author_name($post));
    $date = h(format_date_long($post['date']));
    $link = h($post['link']);

    $excerptBlock = $isPrimary ? "<p class=\"blog-text\">$excerpt</p>" : '';

    return
        "<div class=\"blog-img\">" .
            "<img loading=\"lazy\" decoding=\"async\" src=\"$img\" alt=\"$title blog image\" />" .
        "</div>" .
        "<div class=\"blog-content\">" .
            "<h3 class=\"box-title\"><a href=\"$link\" target=\"_blank\" rel=\"noopener\">$title</a></h3>" .
            $excerptBlock .
            "<a href=\"$link\" class=\"line-btn\" target=\"_blank\" rel=\"noopener\">Learn More <i class=\"fa-regular fa-arrow-right\"></i></a>" .
            "<hr class=\"blog-line\" />" .
            "<div class=\"blog-meta\">" .
                "<a href=\"$link\" target=\"_blank\" rel=\"noopener\"><i class=\"far fa-calendar\"></i> $date</a>" .
                "<span class=\"author\"><i class=\"far fa-user\"></i> $author</span>" .
            "</div>" .
        "</div>";
}

function update_index_html($ROOT, $posts) {
    $path = $ROOT . '/index.html';
    if (!is_file($path) || count($posts) < 3) return false;

    $primary = $posts[0];
    $rest = array_slice($posts, 1, 2);

    $inner =
        '<div class="col-xl-6"><div class="blog-grid">' . build_index_card($primary, true) . '</div></div>' .
        '<div class="col-xl-6">';
    foreach ($rest as $i => $p) {
        $cls = 'blog-grid style2' . ($i > 0 ? ' mt-30' : '');
        $inner .= "<div class=\"$cls\">" . build_index_card($p, false) . '</div>';
    }
    $inner .= '</div>';

    $html = file_get_contents($path);
    [$newHtml, $ok] = replace_container_by_id($html, 'latest-blog-row', $inner);
    if (!$ok) { log_line('index.html: latest-blog-row container not found'); return false; }

    file_put_contents($path, $newHtml);
    log_line('index.html updated');
    return true;
}

/* ---------- blog-card carousels: social-media.html / branding.html / ad-campaign.html ---------- */
function build_carousel_card($post) {
    $title = h(strip_html($post['title']['rendered']));
    $excerptRaw = strip_html($post['excerpt']['rendered']);
    $excerpt = h(mb_substr($excerptRaw, 0, 110) . '…');
    $img = featured_image($post);
    $author = h(author_name($post));
    $date = h(format_date_short($post['date']));
    $link = h($post['link']);

    $imgTag = $img
        ? "<img src=\"$img\" alt=\"$title blog image\">"
        : "<img src=\"assets/img/gallery/blog_1_1.jpg\" alt=\"$title blog image\">";

    return
        "<div class=\"blog-img\">$imgTag</div>" .
        "<div class=\"blog-content\">" .
            "<div class=\"blog-meta\">" .
                "<a href=\"$link\" target=\"_blank\" rel=\"noopener\"><i class=\"fal fa-calendar-days\"></i>$date</a>" .
            "</div>" .
            "<h3 class=\"box-title\"><a href=\"$link\" target=\"_blank\" rel=\"noopener\">$title</a></h3>" .
            "<p class=\"blog-text\">$excerpt</p>" .
            "<div class=\"blog-bottom\">" .
                "<a href=\"$link\" class=\"author\" target=\"_blank\" rel=\"noopener\">By $author</a>" .
                "<a href=\"$link\" class=\"line-btn\" target=\"_blank\" rel=\"noopener\">Read More<i class=\"fas fa-arrow-right\"></i></a>" .
            "</div>" .
        "</div>";
}

function update_carousel_page($ROOT, $filename, $posts) {
    $path = $ROOT . '/' . $filename;
    if (!is_file($path) || count($posts) === 0) return false;

    $html = file_get_contents($path);
    $cardCount = substr_count($html, 'class="blog-card"');
    if ($cardCount === 0) { log_line("$filename: no blog-card elements found"); return false; }

    $updated = 0;
    for ($i = 0; $i < $cardCount; $i++) {
        $post = $posts[$i % count($posts)];
        $inner = build_carousel_card($post);
        [$html, $ok] = replace_nth_blog_card($html, $i, $inner);
        if ($ok) $updated++;
    }

    file_put_contents($path, $html);
    log_line("$filename updated ($updated/$cardCount cards)");
    return true;
}

/* ---------- run ---------- */
$trigger = $isCli ? 'cron' : 'webhook';
log_line("run started (trigger=$trigger)");

$posts = fetch_posts(8);
if ($posts === null) {
    log_line('aborting: could not fetch posts');
    if (!$isCli) echo "FAILED: could not fetch posts from WordPress.\n";
    exit(1);
}

$r1 = update_index_html($ROOT, $posts);
$r2 = update_carousel_page($ROOT, 'social-media.html', $posts);
$r3 = update_carousel_page($ROOT, 'branding.html', $posts);
$r4 = update_carousel_page($ROOT, 'ad-campaign.html', $posts);

log_line("run complete (trigger=$trigger)");

if (!$isCli) {
    echo "OK\n";
    echo 'index.html: ' . ($r1 ? 'updated' : 'skipped') . "\n";
    echo 'social-media.html: ' . ($r2 ? 'updated' : 'skipped') . "\n";
    echo 'branding.html: ' . ($r3 ? 'updated' : 'skipped') . "\n";
    echo 'ad-campaign.html: ' . ($r4 ? 'updated' : 'skipped') . "\n";
}
