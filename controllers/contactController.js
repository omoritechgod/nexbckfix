// controllers/contactController.js
import pool from '../db.js';

// Create new contact
export const createContact = async (req, res) => {
  try {
    const { name, email, company_name, service_type, product_detail } = req.body;

    if (!name || !email || !company_name || !service_type || !product_detail) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newContact = await pool.query(
      `INSERT INTO contacts (name, email, company_name, service_type, product_detail)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, email, company_name, service_type, product_detail]
    );

    res.status(201).json({
      message: 'Contact submitted successfully',
      contact: newContact.rows[0],
    });
  } catch (err) {
    console.error('Error saving contact:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all contacts (Admin)
export const getContacts = async (req, res) => {
  try {
    const contacts = await pool.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.status(200).json(contacts.rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching contacts' });
  }
};
