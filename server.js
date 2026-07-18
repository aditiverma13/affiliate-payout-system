require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/database");
const startAdvancePayoutJob = require("./src/jobs/advancePayoutJob");

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

    startAdvancePayoutJob();

});