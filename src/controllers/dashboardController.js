const Record = require('../models/Record');

// @desc    Get dashboard summary statistics
// @route   GET /api/dashboard/summary
// @access  Private (All authenticated users can view)
const getDashboardSummary = async (req, res) => {
    try {
        const totals = await Record.aggregate([
            {
                $group: {
                    _id: '$type', // Group by 'income' or 'expense'
                    totalAmount: { $sum: '$amount' } 
                }
            }
        ]);

        let totalIncome = 0;
        let totalExpenses = 0;

        totals.forEach((item) => {
            if (item._id === 'income') totalIncome = item.totalAmount;
            if (item._id === 'expense') totalExpenses = item.totalAmount;
        });

        const netBalance = totalIncome - totalExpenses;

        const recentActivity = await Record.find()
            .sort({ date: -1 })
            .limit(5)
            .select('amount type category date notes'); // Only send necessary fields

        res.status(200).json({
            summary: {
                totalIncome,
                totalExpenses,
                netBalance
            },
            recentActivity
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = { getDashboardSummary };