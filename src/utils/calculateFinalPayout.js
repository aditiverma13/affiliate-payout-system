// Returns remaining payout after advance
const calculateFinalPayout = (earning, advance) => {

    return earning - advance;

};

module.exports = calculateFinalPayout;