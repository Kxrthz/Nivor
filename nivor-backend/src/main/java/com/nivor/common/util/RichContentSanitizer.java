package com.nivor.common.util;

import org.jsoup.Jsoup;
import org.jsoup.safety.Safelist;

public final class RichContentSanitizer {
    private static final Safelist ALLOWED = Safelist.basic().addTags("h1", "h2", "h3", "h4", "h5", "h6", "s", "del");

    private RichContentSanitizer() {}

    public static String clean(String html) {
        return Jsoup.clean(html == null ? "" : html, ALLOWED);
    }
}
