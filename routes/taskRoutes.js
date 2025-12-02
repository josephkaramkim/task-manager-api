// Import express
const express = require('express');

// Create router
const router = express.Router();

let tasks = [
  { id: 1, title: 'Learn React', completed: false},
  { id: 2, title: 'Build API', completed: true}
];

router.get('/', (req, res) => {
  res.json(tasks);
});

router.post('/', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
})
// // Import Task model
// const Task = require('../models/Task');

// // Create '/api/tasks' to get all tasks
// router.get('/',  async (req, res) => {
//   try {
//     const tasks = await Task.find();
//     res.json(tasks);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// Export router
module.exports = router;