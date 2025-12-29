import { apiRequest } from "./client/src/lib/queryClient";

const BASE_URL = "http://localhost:5000";

async function main() {
    // 1. Login as Admin
    console.log("Logging in as Admin...");
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: "admin@trishuvaan.com",
            password: "admin123"
        }),
    });

    if (!loginRes.ok) {
        console.error("Login failed:", await loginRes.text());
        return;
    }
    const cookie = loginRes.headers.get("set-cookie");
    console.log("Logged in.");

    // 2. Create a Class
    console.log("Creating test class...");
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const createRes = await fetch(`${BASE_URL}/api/classes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Cookie: cookie || ""
        },
        body: JSON.stringify({
            title: "Test Class to Delete",
            instructor: "Test Instructor",
            date: tomorrow.toISOString(),
            duration: "1 hour",
            course: "Web Development"
        }),
    });

    if (!createRes.ok) {
        console.error("Create class failed:", await createRes.text());
        return;
    }
    const newClass = await createRes.json();
    console.log("Created class:", newClass.id);

    // 3. Delete the Class
    console.log("Deleting class...");
    const deleteRes = await fetch(`${BASE_URL}/api/classes/${newClass.id}`, {
        method: "DELETE",
        headers: {
            Cookie: cookie || ""
        },
    });

    if (!deleteRes.ok) {
        console.error("Delete class failed:", await deleteRes.text());
        return;
    }
    console.log("Delete response:", await deleteRes.json());

    // 4. Verify Deletion
    console.log("Verifying deletion...");
    const getRes = await fetch(`${BASE_URL}/api/classes`, {
        headers: {
            Cookie: cookie || ""
        },
    });
    const classes = await getRes.json();
    const found = classes.find((c: any) => c.id === newClass.id);

    if (found) {
        console.error("Class still exists!");
    } else {
        console.log("Class successfully deleted.");
    }
}

main().catch(console.error);
