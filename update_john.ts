import { db } from "./server/db";
import { users } from "./shared/schema";
import { eq } from "drizzle-orm";

async function main() {
    await db.update(users)
        .set({ courses: ["Web Development"] })
        .where(eq(users.email, "student@trishuvaan.com"));
    console.log("Updated John Student courses.");
    process.exit(0);
}

main().catch(console.error);
