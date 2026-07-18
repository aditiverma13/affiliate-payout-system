const cron = require("node-cron");

const payoutService = require("../services/payoutService");

/*
=========================================================
Advance Payout Cron Job

Runs automatically every minute.

For production you can change the schedule.

This job calls payoutService.runAdvancePayout()

Business Rule:

Only Pending sales

Only advancePaid = false

Therefore running multiple times
will NEVER create duplicate payouts.
=========================================================
*/

const startAdvancePayoutJob = () => {

    cron.schedule("* * * * *", async () => {

        console.log("\n====================================");
        console.log("Running Advance Payout Job...");
        console.log("====================================");

        try {

            const result = await payoutService.runAdvancePayout();

            console.log("Success");
            console.log(result);

        } catch (error) {

            console.error("Advance Payout Job Failed");

            console.error(error.message);

        }

    });

};

module.exports = startAdvancePayoutJob;