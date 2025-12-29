import { apiRequest } from "./client/src/lib/queryClient"; // This won't work in node directly
// We need a standalone script using fetch

const BASE_URL = "http://localhost:5000";

async function main() {
    // 1. Login
    console.log("Logging in...");
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: "student@trishuvaan.com",
            password: "student123"
        }),
    });

    if (!loginRes.ok) {
        console.error("Login failed:", await loginRes.text());
        return;
    }

    const cookie = loginRes.headers.get("set-cookie");
    console.log("Logged in. Cookie:", cookie);

    // 2. Get Classes
    console.log("Fetching classes...");
    const classesRes = await fetch(`${BASE_URL}/api/classes`, {
        headers: {
            Cookie: cookie || "",
        },
    });

    if (!classesRes.ok) {
        console.error("Get classes failed:", await classesRes.text());
        return;
    }

    const classes = await classesRes.json();
    console.log("Classes:", JSON.stringify(classes, null, 2));
}

main().catch(console.error);
