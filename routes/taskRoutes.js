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
router.delete('/:id', (req, res) => {
  const taskIndex = tasks.findIndex((index) => {
    return index.id === Number(req.params.id);
  })
  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

// Update a specific task
router.put('/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === Number(req.params.id));

  if (taskIndex === -1) {
    res.status(404).json({ error: 'Task not found' });
  }
  
  tasks[taskIndex] = {
    ...tasks[taskIndex], 
    ...req.body
  }
  res.json(tasks[taskIndex]);
});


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