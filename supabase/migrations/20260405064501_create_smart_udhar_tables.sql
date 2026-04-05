/*
  # Smart Udhar System Database Schema

  1. New Tables
    - `customers`
      - `id` (uuid, primary key)
      - `name` (text, required) - Customer name
      - `phone` (text, optional) - Customer phone number
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `udhar`
      - `id` (uuid, primary key)
      - `customer_id` (uuid, foreign key) - References customers table
      - `amount` (numeric, required) - Credit amount
      - `status` (text, required) - Status: 'pending' or 'paid'
      - `date` (timestamptz, required) - Date of udhar entry
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on both tables
    - Add policies for public access (for MVP purposes)
    
  3. Indexes
    - Index on customer_id in udhar table for faster lookups
    - Index on status for filtering paid/pending entries
*/

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create udhar table
CREATE TABLE IF NOT EXISTS udhar (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  amount numeric NOT NULL CHECK (amount > 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid')),
  date timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_udhar_customer_id ON udhar(customer_id);
CREATE INDEX IF NOT EXISTS idx_udhar_status ON udhar(status);

-- Enable Row Level Security
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE udhar ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (MVP - allow all operations)
CREATE POLICY "Allow public read access to customers"
  ON customers
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to customers"
  ON customers
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to udhar"
  ON udhar
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to udhar"
  ON udhar
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update to udhar"
  ON udhar
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to udhar"
  ON udhar
  FOR DELETE
  TO anon
  USING (true);