// controllers/testimonialController.js
import pool from '../db.js';

// Submit testimonial
export const createTestimonial = async (req, res) => {
  try {
    const { name, testimony } = req.body;

    if (!name || !testimony) {
      return res.status(400).json({ message: 'Name and testimony are required' });
    }

    const newTestimonial = await pool.query(
      `INSERT INTO testimonials (name, testimony)
       VALUES ($1, $2) RETURNING *`,
      [name, testimony]
    );

    res.status(201).json({
      message: 'Testimonial submitted successfully, awaiting approval',
      testimonial: newTestimonial.rows[0],
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all testimonials (Admin)
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await pool.query('SELECT * FROM testimonials ORDER BY created_at DESC');
    res.status(200).json(testimonials.rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching testimonials' });
  }
};

// Get only approved testimonials (Public)
export const getApprovedTestimonials = async (req, res) => {
  try {
    const testimonials = await pool.query(
      `SELECT * FROM testimonials WHERE status = 'approved' ORDER BY created_at DESC`
    );
    res.status(200).json(testimonials.rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching testimonials' });
  }
};

// Approve or Reject testimonial (Admin)
export const updateTestimonialStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'approved' or 'rejected'

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const updated = await pool.query(
      `UPDATE testimonials SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );

    if (updated.rows.length === 0) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }

    res.status(200).json({
      message: `Testimonial ${status} successfully`,
      testimonial: updated.rows[0],
    });
  } catch (err) {
    res.status(500).json({ message: 'Error updating testimonial' });
  }
};
