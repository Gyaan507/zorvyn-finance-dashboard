const Record = require('../models/Record');

// @desc    Create a new financial record
// @route   POST /api/records
// @access  Private/Admin
const createRecord = async (req, res) => {
    try {
        const { amount, type, category, date, notes } = req.body;

        const record = await Record.create({
            amount,
            type,
            category,
            date: date || Date.now(),
            notes,
            createdBy: req.user._id 
        });

        res.status(201).json(record);
    } catch (error) {
        res.status(400).json({ message: 'Failed to create record', error: error.message });
    }
};

// @desc    Get all financial records (with filtering and pagination)
// @route   GET /api/records
// @access  Private/Analyst, Admin
const getRecords = async (req, res) => {
    try {

        const query = {};
        if (req.query.type) query.type = req.query.type;
        if (req.query.category) query.category = req.query.category;

        const page = parseInt(req.query.page, 10) || 1;   
        const limit = parseInt(req.query.limit, 10) || 10; 
        const startIndex = (page - 1) * limit;

        const total = await Record.countDocuments(query);

        const records = await Record.find(query)
            .sort({ date: -1 })
            .skip(startIndex)   
            .limit(limit)      
            .populate('createdBy', 'email role');

        const pagination = {
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalRecords: total
        };

        
        res.status(200).json({ success: true, pagination, data: records });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @desc    Update a record
// @route   PUT /api/records/:id
// @access  Private/Admin
const updateRecord = async (req, res) => {
    try {
        let record = await Record.findById(req.params.id);

        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }

        record = await Record.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true 
        });

        res.status(200).json(record);
    } catch (error) {
        res.status(400).json({ message: 'Failed to update record', error: error.message });
    }
};

// @desc    Delete a record
// @route   DELETE /api/records/:id
// @access  Private/Admin
const deleteRecord = async (req, res) => {
    try {
        const record = await Record.findById(req.params.id);

        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }

        await record.deleteOne();
        res.status(200).json({ message: 'Record removed successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};




module.exports = { createRecord, getRecords, updateRecord, deleteRecord };