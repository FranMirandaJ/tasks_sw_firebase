const Task = require("../models/task.model");
const { ConectionError, ValidationError } = require("../utils/errors");
const { validateTask } = require("../utils/validations");

async function findAll(req, res) {
  try {
    const data = await Task.findAll();
    res.status(200).json(data);
  } catch (error) {
    if (error instanceof ConectionError) {
      return res.status(500).json({ message: error.message });
    }
    return res.status(500).json({ message: "Error interno del servidor" });
  }
  const data = Task.findAll();
  res.status(200).json(data);
}

async function findById(req, res) {
  try {
    const task = await Task.findById(req.params.id);
    return task ? res.status(200).json(task) : res.status(404).json({ message: "Tarea no encontrada" });
  } catch (error) {
    if (error instanceof ConectionError) {
      return res.status(500).json({ message: error.message });
    }
    return res.status(500).json({ message: "Error interno del servidor" });
  }
}

async function addTask(req, res) {

  try {
    validateTask(req.body);
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ message: error.message });
    }
  }

  try {
    const newTask = await Task.addTask(req.body);
    res.status(201).json(newTask);
  } catch (error) {
    if (error instanceof ConectionError) {
      return res.status(500).json({ message: error.message });
    }
    return res.status(500).json({ message: "Error interno del servidor" });
  }

}

async function updateTask(req, res) {
  try {
    const updated = await Task.updateTask(req.params.id, req.body); 
    return updated ? res.status(200).json(updated) :  res.status(404).json({ message: "Tarea no encontrada" });
  } catch (error) {
    if (error instanceof ConectionError) {
      return res.status(500).json({ message: error.message });
    }
    return res.status(500).json({ message: "Error interno del servidor" });
  }
}

async function deleteTask(req, res) {
  try {
    const deleted = await Task.deleteTask(req.params.id);
    return deleted ? res.status(204).send() : res.status(404).json({ message: "Tarea no encontrada" });
  } catch (error) {
    if (error instanceof ConectionError) {
      return res.status(500).json({ message: error.message });
    }
    return res.status(500).json({ message: "Error interno del servidor" });
  }
}

module.exports = {
  findAll,
  findById,
  addTask,
  updateTask,
  deleteTask,
};
