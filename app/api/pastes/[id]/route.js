
import pool from "../../../../lib/db";

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        // Atomically check availability and increment view count
        const result = await pool.query(
            `UPDATE pastes
             SET view_count = view_count + 1
             WHERE id = $1
               AND (expires_at IS NULL OR expires_at > NOW())
               AND (max_views IS NULL OR view_count < max_views)
             RETURNING id, content, expires_at, max_views, view_count`,
            [id]
        );

        if (result.rows.length === 0) {
            // Find out why the paste could not be retrieved
            const check = await pool.query(
                `SELECT expires_at, max_views, view_count
                 FROM pastes
                 WHERE id = $1`,
                [id]
            );

            if (check.rows.length === 0) {
                return Response.json(
                    { error: "Paste not found" },
                    { status: 404 }
                );
            }

            const paste = check.rows[0];

            if (
                paste.expires_at &&
                new Date(paste.expires_at) <= new Date()
            ) {
                return Response.json(
                    { error: "Paste has expired" },
                    { status: 404 }
                );
            }

            return Response.json(
                { error: "Paste view limit reached" },
                { status: 404 }
            );
        }

        const paste = result.rows[0];

        return Response.json({
            id: paste.id,
            content: paste.content,
            expires_at: paste.expires_at,
            remaining_views: paste.max_views === null
                ? null
                : paste.max_views - paste.view_count
        });

    } catch (error) {
        console.error("Get paste error:", error);

        return Response.json(
            { error: "Failed to retrieve paste" },
            { status: 500 }
        );
    }
}
