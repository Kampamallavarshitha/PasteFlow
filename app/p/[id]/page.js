
import { headers } from "next/headers";

async function getPaste(id) {
    const requestHeaders = await headers();
    const host = requestHeaders.get("host");
    const protocol =
        requestHeaders.get("x-forwarded-proto") || "http";

    const response = await fetch(
        `${protocol}://${host}/api/pastes/${id}`,
        {
            cache: "no-store",
        }
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
}


export default async function PastePage({ params }) {
    const { id } = await params;
    const paste = await getPaste(id);

    if (!paste) {
        return (
            <main style={{
                padding: "40px",
                textAlign: "center"
            }}>
                <h1>Paste Not Found</h1>
                <p>
                    This paste may have expired or reached its view limit.
                </p>
                <a href="/">Create a new paste</a>
            </main>
        );
    }

    return (
        <main style={{
            maxWidth: "800px",
            margin: "60px auto",
            padding: "20px"
        }}>
            <h1>PasteFlow</h1>
            <h2>Shared Paste</h2>

            <pre style={{
                background: "#f4f4f4",
                padding: "24px",
                borderRadius: "8px",
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                fontSize: "16px"
            }}>
                {paste.content}
            </pre>

            <p>Paste ID: {paste.id}</p>

            <p>
                Remaining views:{" "}
                {paste.remaining_views ?? "Unlimited"}
            </p>

            <a href="/">Create another paste</a>
        </main>
    );
}
