/*
-----------------------------------------------------
Payout Status
-----------------------------------------------------
PENDING     -> Waiting to process
SUCCESS     -> Successfully transferred
FAILED      -> Transfer failed
CANCELLED   -> Cancelled
REJECTED    -> Rejected by payment gateway
-----------------------------------------------------
*/

const PAYOUT_STATUS = {

    PENDING: "pending",

    SUCCESS: "success",

    FAILED: "failed",

    CANCELLED: "cancelled",

    REJECTED: "rejected",

};

module.exports = PAYOUT_STATUS;