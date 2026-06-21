const db = require('./config/db');

async function testConnection() {
    try {
        console.log("Connecting to database...");
        const [rows] = await db.query("SELECT 1 + 1 AS result");
        console.log("Success! Query result:", rows);
        process.exit(0);
    } catch (err) {
        console.error("Connection failed:", err);
        process.exit(1);
    }
}

testConnection();
