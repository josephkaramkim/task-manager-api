// Import express
const express = require('express');

// Create router
const router = express.Router();

// Import Task model
const Task = require('../models/Task');

// Get all current tasks 
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Push a new task
router.post('/', async (req, res) => {
  try {
    const task = new Task(req.body);
    const savedTask = await task.save();
    res.status(201).json(savedTask)
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Find a specific task
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.status(200).json(task);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Delete a specific task
router.delete('/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (deletedTask) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Task not found' });
    }
  } catch (error) {
    res.status(500).send({ error: error.message })
  }
});

// Update a specific task
router.put('/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (updatedTask) {
      res.status(200).json(updatedTask);
    } else {
      res.status(404).json({ error: 'Task not found'});
    }
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
}) 
// // Create '/api/tasks' to get all tasks
// router.get('/',  async (req, res) => {
//   try {
//     const tasks = await Task.find();
//     res.json(tasks);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

module.exports = router;