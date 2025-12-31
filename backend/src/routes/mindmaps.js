const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
  getMindMaps,
  getMindMap,
  createMindMap,
  updateMindMap,
  deleteMindMap,
  duplicateMindMap,
  getPublicMindMaps
} = require('../controllers/mindMapController');

const router = express.Router();

// Validation rules
const mindMapValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('nodes')
    .optional()
    .isArray()
    .withMessage('Nodes must be an array'),
  body('connections')
    .optional()
    .isArray()
    .withMessage('Connections must be an array'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('tags.*')
    .optional()
    .trim()
    .isLength({ max: 30 })
    .withMessage('Each tag cannot exceed 30 characters'),
  body('isPublic')
    .optional()
    .isBoolean()
    .withMessage('isPublic must be a boolean')
];

// Public routes
router.get('/public', getPublicMindMaps);

// Protected routes
router.use(auth); // Apply authentication to all routes below

router.get('/', getMindMaps);
router.get('/:id', getMindMap);
router.post('/', mindMapValidation, createMindMap);
router.put('/:id', mindMapValidation, updateMindMap);
router.delete('/:id', deleteMindMap);
router.post('/:id/duplicate', duplicateMindMap);

module.exports = router;