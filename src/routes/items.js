const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/auth');
const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  explainItem
} = require('../controllers/items.controller');

// All routes protected by admin token
router.get('/', adminAuth, getAllItems);
router.get('/:id', adminAuth, getItemById);
router.post('/', adminAuth, createItem);
router.put('/:id', adminAuth, updateItem);
router.delete('/:id', adminAuth, deleteItem);
router.get('/explain/:id', adminAuth, explainItem);

module.exports = router;