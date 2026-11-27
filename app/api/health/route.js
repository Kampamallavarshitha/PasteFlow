

import pool from "../../../lib/db.js";

export async function GET() {
    try {
        const result = await pool.query(
            "SELECT NOW() AS current_time"
        );

        return Response.json({
            success: true,
            message: "PasteFlow database connected successfully",
            databaseTime: result.rows[0].current_time,
        });

    } catch (error) {
        console.error("Database connection error:", error);

        return Response.json({
            success: false,
            message: "Database connection failed",
        }, { status: 500 });
    }
}
