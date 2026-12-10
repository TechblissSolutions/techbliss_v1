<?php
/**
 * Plugin Name: TechBliss Blog Webhook
 * Description: Fires a background HTTP request to the main site whenever a
 *              post is published/updated, so its static homepage + blog
 *              carousels rewrite themselves with the latest post immediately
 *              — instead of waiting for the safety-net cron job to catch up.
 *
 * INSTALL: upload this single file to wp-content/mu-plugins/ on the
 * techbliss.in/blog WordPress install (create the mu-plugins folder if it
 * doesn't exist yet). "mu" = must-use, so it's always active — no plugins
 * page, no activation step, can't be accidentally deactivated.
 *
 * The token below MUST match WEBHOOK_TOKEN in
 * about.html/assets/cron/update-latest-blog.php on the main site.
 */

define('TECHBLISS_WEBHOOK_TOKEN', 'xa8SeIV9v4DQoh7_4qPD7ULK9GEc0Hq9LPJbDB24AXg'); // must match the main site
define('TECHBLISS_WEBHOOK_URL', 'https://techbliss.in/assets/cron/update-latest-blog.php');

/**
 * Fires whenever a post's status changes — we only care about the moment it
 * newly becomes "publish" (covers both brand-new posts and scheduled posts
 * going live), not every subsequent draft-save or edit.
 */
add_action('transition_post_status', function ($newStatus, $oldStatus, $post) {
    if ($post->post_type !== 'post') return;
    if ($newStatus !== 'publish' || $oldStatus === 'publish') return;

    techbliss_trigger_blog_rebuild();
}, 10, 3);

function techbliss_trigger_blog_rebuild() {
    $url = add_query_arg('token', TECHBLISS_WEBHOOK_TOKEN, TECHBLISS_WEBHOOK_URL);

    // Fire-and-forget: short timeout, don't block the WordPress publish
    // request waiting for the main site to finish rewriting its HTML.
    wp_remote_get($url, [
        'timeout'   => 5,
        'blocking'  => false,
        'sslverify' => true,
    ]);
}
