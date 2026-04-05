const supabase = require('../config/database');

class Customer {
  static async create(customerData) {
    const { data, error } = await supabase
      .from('customers')
      .insert([{
        name: customerData.name,
        phone: customerData.phone || ''
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async getAll() {
    const { data, error } = await supabase
      .from('customers')
      .select(`
        *,
        udhar(amount, status)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    const customersWithTotal = data.map(customer => {
      const totalPending = customer.udhar
        .filter(u => u.status === 'pending')
        .reduce((sum, u) => sum + parseFloat(u.amount), 0);

      return {
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        created_at: customer.created_at,
        totalPending: totalPending
      };
    });

    return customersWithTotal;
  }

  static async getById(id) {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    return data;
  }
}

module.exports = Customer;
