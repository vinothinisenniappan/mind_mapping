const MindMap = require('../models/MindMap');
const { validationResult } = require('express-validator');

// Get all mind maps for user
const getMindMaps = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';
    const sortBy = req.query.sortBy || 'lastModified';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    let query = { owner: req.user._id };

    // Add search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const mindmaps = await MindMap.find(query)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit)
      .select('title description tags isPublic createdAt lastModified')
      .populate('owner', 'username email');

    const total = await MindMap.countDocuments(query);

    res.json({
      mindmaps,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });

  } catch (error) {
    console.error('Get mind maps error:', error);
    res.status(500).json({ message: 'Server error while fetching mind maps' });
  }
};

// Get single mind map
const getMindMap = async (req, res) => {
  try {
    const mindmap = await MindMap.findById(req.params.id)
      .populate('owner', 'username email')
      .populate('collaborators.user', 'username email');

    if (!mindmap) {
      return res.status(404).json({ message: 'Mind map not found' });
    }

    // Check if user has access to the mind map
    const hasAccess = mindmap.owner._id.toString() === req.user._id.toString() ||
                     mindmap.isPublic ||
                     mindmap.collaborators.some(c => c.user._id.toString() === req.user._id.toString());

    if (!hasAccess) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(mindmap);

  } catch (error) {
    console.error('Get mind map error:', error);
    res.status(500).json({ message: 'Server error while fetching mind map' });
  }
};

// Create mind map
const createMindMap = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const mindMapData = {
      ...req.body,
      owner: req.user._id
    };

    const mindmap = new MindMap(mindMapData);
    await mindmap.save();

    const populatedMindmap = await MindMap.findById(mindmap._id)
      .populate('owner', 'username email');

    res.status(201).json({
      message: 'Mind map created successfully',
      mindmap: populatedMindmap
    });

  } catch (error) {
    console.error('Create mind map error:', error);
    res.status(500).json({ message: 'Server error while creating mind map' });
  }
};

// Update mind map
const updateMindMap = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const mindmap = await MindMap.findById(req.params.id);
    
    if (!mindmap) {
      return res.status(404).json({ message: 'Mind map not found' });
    }

    // Check if user has edit permission
    const canEdit = mindmap.owner.toString() === req.user._id.toString() ||
                   mindmap.collaborators.some(c => 
                     c.user.toString() === req.user._id.toString() && 
                     ['edit', 'admin'].includes(c.permission)
                   );

    if (!canEdit) {
      return res.status(403).json({ message: 'Permission denied' });
    }

    Object.assign(mindmap, req.body);
    mindmap.lastModified = new Date();
    await mindmap.save();

    const populatedMindmap = await MindMap.findById(mindmap._id)
      .populate('owner', 'username email')
      .populate('collaborators.user', 'username email');

    res.json({
      message: 'Mind map updated successfully',
      mindmap: populatedMindmap
    });

  } catch (error) {
    console.error('Update mind map error:', error);
    res.status(500).json({ message: 'Server error while updating mind map' });
  }
};

// Delete mind map
const deleteMindMap = async (req, res) => {
  try {
    const mindmap = await MindMap.findById(req.params.id);
    
    if (!mindmap) {
      return res.status(404).json({ message: 'Mind map not found' });
    }

    // Only owner can delete
    if (mindmap.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Permission denied' });
    }

    await MindMap.findByIdAndDelete(req.params.id);

    res.json({ message: 'Mind map deleted successfully' });

  } catch (error) {
    console.error('Delete mind map error:', error);
    res.status(500).json({ message: 'Server error while deleting mind map' });
  }
};

// Duplicate mind map
const duplicateMindMap = async (req, res) => {
  try {
    const originalMindmap = await MindMap.findById(req.params.id);
    
    if (!originalMindmap) {
      return res.status(404).json({ message: 'Mind map not found' });
    }

    // Check if user has access to the mind map
    const hasAccess = originalMindmap.owner.toString() === req.user._id.toString() ||
                     originalMindmap.isPublic ||
                     originalMindmap.collaborators.some(c => c.user.toString() === req.user._id.toString());

    if (!hasAccess) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Create duplicate
    const duplicateData = originalMindmap.toObject();
    delete duplicateData._id;
    delete duplicateData.createdAt;
    delete duplicateData.updatedAt;
    
    duplicateData.title = `${duplicateData.title} (Copy)`;
    duplicateData.owner = req.user._id;
    duplicateData.collaborators = [];
    duplicateData.isPublic = false;

    const duplicateMindmap = new MindMap(duplicateData);
    await duplicateMindmap.save();

    const populatedDuplicate = await MindMap.findById(duplicateMindmap._id)
      .populate('owner', 'username email');

    res.status(201).json({
      message: 'Mind map duplicated successfully',
      mindmap: populatedDuplicate
    });

  } catch (error) {
    console.error('Duplicate mind map error:', error);
    res.status(500).json({ message: 'Server error while duplicating mind map' });
  }
};

// Get public mind maps
const getPublicMindMaps = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';

    let query = { isPublic: true };

    // Add search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const mindmaps = await MindMap.find(query)
      .sort({ lastModified: -1 })
      .skip(skip)
      .limit(limit)
      .select('title description tags owner createdAt lastModified')
      .populate('owner', 'username');

    const total = await MindMap.countDocuments(query);

    res.json({
      mindmaps,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });

  } catch (error) {
    console.error('Get public mind maps error:', error);
    res.status(500).json({ message: 'Server error while fetching public mind maps' });
  }
};

module.exports = {
  getMindMaps,
  getMindMap,
  createMindMap,
  updateMindMap,
  deleteMindMap,
  duplicateMindMap,
  getPublicMindMaps
};