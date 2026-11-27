

import pool from "../../../lib/db";
import { randomBytes } from "crypto";

export async function POST(request) {
    try {
        const body = await request.json();

        const { content, ttl_seconds, max_views } = body;

        // Validate paste content
        if (typeof content !== "string" || content.trim() === "") {
            return Response.json(
                { error: "Content is required" },
                { status: 400 }
            );
        }

        // Validate expiry time
        if (
            ttl_seconds !== undefined &&
            (!Number.isInteger(ttl_seconds) || ttl_seconds <= 0)
        ) {
            return Response.json(
                { error: "ttl_seconds must be a positive integer" },
                { status: 400 }
            );
        }

        // Validate maximum views
        if (
            max_views !== undefined &&
            (!Number.isInteger(max_views) || max_views <= 0)
        ) {
            return Response.json(
                { error: "max_views must be a positive integer" },
                { status: 400 }
            );
        }

        // Generate unique paste ID
        const id = randomBytes(8).toString("hex");

        // Calculate expiry time
        const expiresAt = ttl_seconds
            ? new Date(Date.now() + ttl_seconds * 1000)
            : null;

        // Save paste in PostgreSQL
        await pool.query(
            `INSERT INTO pastes
            (id, content, expires_at, max_views)
            VALUES ($1, $2, $3, $4)`,
            [id, content, expiresAt, max_views ?? null]
        );

        const origin = new URL(request.url).origin;

        return Response.json(
            {
                id,
                url: `${origin}/p/${id}`,
                expires_at: expiresAt,
                max_views: max_views ?? null,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Create paste error:", error);

        return Response.json(
            { error: "Failed to create paste" },
            { status: 500 }
        );
    }
}
