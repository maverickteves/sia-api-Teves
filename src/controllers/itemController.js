const itemService = require('../services/itemService');

export async function getAllItems(req, res) {
    try {
        const items = await itemService.fetchAllitem();
        
        return res.status(200).json(
            {
                success: true,
                message: "Items retrieved successfully.",
                data: items,
            });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export async function getItemById(req, res) {
    try {
        const { id } = req.params.id;

        const item = await itemService.getItemById(id);

        return res.status(200).json({
            success: true,
            message: "Item retrieved successfully.",
            data: item,
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
}

module.exports = {
    getAllItems,
    getItemById,
};
