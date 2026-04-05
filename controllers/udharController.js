const Udhar = require('../models/udhar');
const Customer = require('../models/customer');

const udharController = {
  async createUdhar(req, res) {
    try {
      const { customer_id, amount, date } = req.body;

      if (!customer_id) {
        return res.status(400).json({
          success: false,
          message: 'Customer ID is required'
        });
      }

      if (!amount || amount <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Valid amount is required'
        });
      }

      const customer = await Customer.getById(customer_id);
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: 'Customer not found'
        });
      }

      const udhar = await Udhar.create({ customer_id, amount, date });

      res.status(201).json({
        success: true,
        message: 'Udhar entry created successfully',
        data: udhar
      });
    } catch (error) {
      console.error('Error creating udhar:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create udhar entry',
        error: error.message
      });
    }
  },

  async getAllUdhar(req, res) {
    try {
      const udharEntries = await Udhar.getAll();

      res.status(200).json({
        success: true,
        count: udharEntries.length,
        data: udharEntries
      });
    } catch (error) {
      console.error('Error fetching udhar entries:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch udhar entries',
        error: error.message
      });
    }
  },

  async markAsPaid(req, res) {
    try {
      const { id } = req.params;

      const udhar = await Udhar.markAsPaid(id);

      res.status(200).json({
        success: true,
        message: 'Udhar marked as paid',
        data: udhar
      });
    } catch (error) {
      console.error('Error updating udhar:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update udhar status',
        error: error.message
      });
    }
  },

  async getDashboard(req, res) {
    try {
      const stats = await Udhar.getDashboardStats();

      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch dashboard statistics',
        error: error.message
      });
    }
  }
};

module.exports = udharController;
