const express = require('express');
const mongoose = require('mongoose');

const Note = require('../models/Note');
const { protect } = require('../middleware/auth');
const appEvents = require('../events/appEvents');

const router = express.Router();

router.use(protect);

router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: 'title and content are required'
      });
    }

    const note = await Note.create({
      title,
      content,
      owner: req.user.id
    });

    appEvents.emit('noteCreated', note);

    return res.status(201).json(note);

  } catch (err) {
    console.error('NOTE CREATE ERROR:', err);

    return res.status(500).json({
      message: 'Server error while creating note',
      error: err.message
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({
      owner: req.user.id
    });

    return res.status(200).json(notes);

  } catch (err) {
    console.error('FETCH NOTES ERROR:', err);

    return res.status(500).json({
      message: 'Server error while fetching notes',
      error: err.message
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid note id'
      });
    }

    const note = await Note.findOne({
      _id: req.params.id,
      owner: req.user.id
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found'
      });
    }

    return res.status(200).json(note);

  } catch (err) {
    console.error('GET NOTE ERROR:', err);

    return res.status(500).json({
      message: 'Server error',
      error: err.message
    });
  }
});

router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid note id'
      });
    }

    const { title, content } = req.body;

    const updates = {};

    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'At least title or content is required'
      });
    }

    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user.id
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!note) {
      return res.status(404).json({
        message: 'Note not found'
      });
    }

    return res.status(200).json(note);

  } catch (err) {
    console.error('UPDATE NOTE ERROR:', err);

    return res.status(500).json({
      message: 'Server error while updating note',
      error: err.message
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid note id'
      });
    }

    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id
    });

    if (!note) {
      return res.status(404).json({
        message: 'Note not found'
      });
    }

    appEvents.emit('noteDeleted', note._id);

    return res.status(200).json({
      message: 'Note deleted'
    });

  } catch (err) {
    console.error('DELETE NOTE ERROR:', err);

    return res.status(500).json({
      message: 'Server error while deleting note',
      error: err.message
    });
  }
});

module.exports = router;