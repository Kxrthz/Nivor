package com.nivor.common.util;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertFalse;

import org.junit.jupiter.api.Test;

class RichContentSanitizerTest {
    @Test void retainsEditorHeadingsAndStrikeWhileRemovingUnsafeMarkup() {
        String clean = RichContentSanitizer.clean("<h2 onclick=\"alert(1)\">Title</h2><p><s>removed</s></p><script>alert(1)</script><img src=x onerror=alert(1)>");

        assertTrue(clean.contains("<h2>Title</h2>"));
        assertTrue(clean.contains("<s>removed</s>"));
        assertFalse(clean.contains("onclick"));
        assertFalse(clean.contains("<script"));
        assertFalse(clean.contains("onerror"));
    }
}
