const supabase = require('../config/database');

class Udhar {
  static async create(udharData) {
    const { data, error } = await supabase
      .from('udhar')
      .insert([{
        customer_id: udharData.customer_id,
        amount: udharData.amount,
        status: 'pending',
        date: udharData.date || new Date().toISOString()
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async getAll() {
    const { data, error } = await supabase
      .from('udhar')
      .select(`
        *,
        customers(name, phone)
      `)
      .order('date', { ascending: false });

    if (error) throw error;

    const formattedData = data.map(u => ({
      id: u.id,
      customer_id: u.customer_id,
      customer_name: u.customers.name,
      customer_phone: u.customers.phone,
      amount: parseFloat(u.amount),
      status: u.status,
      date: u.date,
      created_at: u.created_at
    }));

    return formattedData;
  }

  static async markAsPaid(id) {
    const { data, error } = await supabase
      .from('udhar')
      .update({ status: 'paid' })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  static async getDashboardStats() {
    const { data, error } = await supabase
      .from('udhar')
      .select('amount, status');

    if (error) throw error;

    const totalPending = data
      .filter(u => u.status === 'pending')
      .reduce((sum, u) => sum + parseFloat(u.amount), 0);

    const totalPaid = data
      .filter(u => u.status === 'paid')
      .reduce((sum, u) => sum + parseFloat(u.amount), 0);

    return {
      totalPending,
      totalPaid,
      totalEntries: data.length
    };
  }
}

module.exports = Udhar;
