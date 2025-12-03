// Import express
const express = require('express');

// Create router
const router = express.Router();

// Import Task model
const Task = require('../models/Task');

// Import Middleware to verify tokens
const authMiddleware = require('../middleware/auth');

// Get all current tasks 
router.get('/', authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.userId });
    res.json(tasks);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Push a new task
router.post('/', authMiddleware, async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,
      description: req.body.description,
      user: req.userId
    });
    const savedTask = await task.save();
    res.status(201).json(savedTask)
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Find a specific task
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    // Check Task database for same id as path parameter
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    // Check if task object user is equal to logged in user from middleware test
    if (task.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    return res.status(200).json(task);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Delete a specific task
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    // Find the task in database that matches params id
    const task = await Task.findById(req.params.id);

    // Check if task exists
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    // Check if task object user is equal to logged in user
    if (task.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    // Delete the task
    await Task.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
});

// Update a specific task
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    // Save task object of the id that matches Task database id
    const task = await Task.findById(req.params.id);

    // Check if that task exists
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    // Check if id of that task matches current user id as well
    if (task.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    // Update the task after the verifcations
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    // Send json data of the updated task
    res.status(200).json(updatedTask);
  } catch (error) {
      res.status(500).send({ error: error.message });
  }
});

module.exports = router;