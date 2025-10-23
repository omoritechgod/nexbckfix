import express from 'express';
import { createContact, getContacts } from '../controllers/contactController.js';

const router = express.Router();

router.post('/', createContact);   // POST /api/contacts
router.get('/', getContacts);      // GET /api/contacts (admin)

export default router;
