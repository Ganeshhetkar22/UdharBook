const Customer = require('../models/customer');

const customerController = {
  async createCustomer(req, res) {
    try {
      const { name, phone } = req.body;

      if (!name || name.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'Customer name is required'
        });
      }

      const customer = await Customer.create({ name, phone });

      res.status(201).json({
        success: true,
        message: 'Customer created successfully',
        data: customer
      });
    } catch (error) {
      console.error('Error creating customer:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create customer',
        error: error.message
      });
    }
  },

  async getAllCustomers(req, res) {
    try {
      const customers = await Customer.getAll();

      res.status(200).json({
        success: true,
        count: customers.length,
        data: customers
      });
    } catch (error) {
      console.error('Error fetching customers:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch customers',
        error: error.message
      });
    }
  }
};

module.exports = customerController;
