require("dotenv").config();

const app = require("./app");
const checkDatabase = require("./config/checkDatabase");

const PORT = process.env.PORT || 3000;

async function startServer() {
    await checkDatabase();

    app.listen(PORT, () => {
        console.log(`WorkBoard API running on port ${PORT}`);
    });
}

startServer();