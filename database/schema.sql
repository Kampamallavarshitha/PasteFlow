

CREATE TABLE IF NOT EXISTS pastes (
    id VARCHAR(21) PRIMARY KEY,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ,
    max_views INTEGER,
    view_count INTEGER DEFAULT 0,

    CONSTRAINT valid_max_views
        CHECK (max_views IS NULL OR max_views > 0),

    CONSTRAINT valid_view_count
        CHECK (view_count >= 0)
);
