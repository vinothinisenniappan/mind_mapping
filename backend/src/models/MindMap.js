const mongoose = require('mongoose');

const NodeSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: [true, 'Node text is required'],
    trim: true,
    maxlength: [500, 'Node text cannot exceed 500 characters']
  },
  x: {
    type: Number,
    required: true,
    default: 0
  },
  y: {
    type: Number,
    required: true,
    default: 0
  },
  width: {
    type: Number,
    default: 150
  },
  height: {
    type: Number,
    default: 80
  },
  color: {
    type: String,
    default: '#3498db',
    match: [/^#[0-9A-F]{6}$/i, 'Please provide a valid hex color']
  },
  backgroundColor: {
    type: String,
    default: '#ffffff',
    match: [/^#[0-9A-F]{6}$/i, 'Please provide a valid hex color']
  },
  fontSize: {
    type: Number,
    default: 14,
    min: [8, 'Font size cannot be less than 8'],
    max: [36, 'Font size cannot exceed 36']
  },
  fontWeight: {
    type: String,
    enum: ['normal', 'bold'],
    default: 'normal'
  },
  borderRadius: {
    type: Number,
    default: 8,
    min: 0,
    max: 50
  },
  isRoot: {
    type: Boolean,
    default: false
  }
});

const ConnectionSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  source: {
    type: String,
    required: [true, 'Source node ID is required']
  },
  target: {
    type: String,
    required: [true, 'Target node ID is required']
  },
  color: {
    type: String,
    default: '#95a5a6',
    match: [/^#[0-9A-F]{6}$/i, 'Please provide a valid hex color']
  },
  strokeWidth: {
    type: Number,
    default: 2,
    min: 1,
    max: 10
  },
  style: {
    type: String,
    enum: ['solid', 'dashed', 'dotted'],
    default: 'solid'
  }
});

const MindMapSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Mind map title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  nodes: [NodeSchema],
  connections: [ConnectionSchema],
  settings: {
    canvasWidth: {
      type: Number,
      default: 2000
    },
    canvasHeight: {
      type: Number,
      default: 1500
    },
    backgroundColor: {
      type: String,
      default: '#f8f9fa'
    },
    gridVisible: {
      type: Boolean,
      default: true
    },
    snapToGrid: {
      type: Boolean,
      default: false
    }
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  collaborators: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    permission: {
      type: String,
      enum: ['view', 'edit', 'admin'],
      default: 'view'
    }
  }],
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update lastModified on save
MindMapSchema.pre('save', function(next) {
  this.lastModified = new Date();
  next();
});

// Index for better query performance
MindMapSchema.index({ owner: 1, createdAt: -1 });
MindMapSchema.index({ title: 'text', description: 'text' });
MindMapSchema.index({ tags: 1 });
MindMapSchema.index({ isPublic: 1 });

module.exports = mongoose.model('MindMap', MindMapSchema);