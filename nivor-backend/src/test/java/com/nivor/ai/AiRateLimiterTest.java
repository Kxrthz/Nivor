package com.nivor.ai;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

class AiRateLimiterTest {
    @Test void rateLimitUses429Status() {
        AiRateLimiter limiter = new AiRateLimiter();
        for (int i = 0; i < 30; i++) limiter.check("test-user");
        ResponseStatusException error = assertThrows(ResponseStatusException.class, () -> limiter.check("test-user"));
        assertEquals(429, error.getStatusCode().value());
    }
}
