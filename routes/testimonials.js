import express from 'express';
import {
  createTestimonial,
  getTestimonials,
  getApprovedTestimonials,
  updateTestimonialStatus,
} from '../controllers/testimonialController.js';

const router = express.Router();

router.post('/', createTestimonial);                 // POST /api/testimonials
router.get('/', getTestimonials);                    // GET /api/testimonials (admin)
router.get('/approved', getApprovedTestimonials);    // GET /api/testimonials/approved (public)
router.put('/:id/status', updateTestimonialStatus);  // PUT /api/testimonials/:id/status (admin)

export default router;
