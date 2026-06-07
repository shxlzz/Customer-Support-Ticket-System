const express = require('express');
const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} = require('../controllers/ticketController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, createTicket);
router.get('/', auth, getTickets);
router.get('/:id', auth, getTicketById);
router.patch('/:id', auth, updateTicket);
router.delete('/:id', auth, deleteTicket);

module.exports = router;
