/*
-----------------------------------------------------
Payout Types
-----------------------------------------------------
ADVANCE     -> 10% advance payout
FINAL       -> Remaining amount after approval
ADJUSTMENT  -> Deduct advance for rejected sale
WITHDRAWAL  -> User withdraws balance
-----------------------------------------------------
*/

const PAYOUT_TYPE = {

    ADVANCE: "advance",

    FINAL: "final",

    ADJUSTMENT: "adjustment",

    WITHDRAWAL: "withdrawal",

};

module.exports = PAYOUT_TYPE;