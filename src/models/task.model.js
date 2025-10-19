// const { randomUUID } = require("node:crypto");
const { db } = require("./firebase");
const { ConectionError, ValidationError } = require("../utils/errors");
const { validateTask } = require("../utils/validations");

const tasksCollection = db.collection('tasks');

// let tasks = [
//   {
//     id: randomUUID(),
//     title: "Tarea de ejemplo",
//     description: "Esta es una tarea de ejemplo",
//     completed: false,
//   },
// ];

async function findAll() {
  try {
    const snapshot = await tasksCollection.get();
    const tasks = [];
    snapshot.forEach(doc => {
      tasks.push({ id: doc.id, ...doc.data() });
    })
    return tasks;
  } catch (error) {
    console.error("Error al obtener las tareas:", error);
    throw new ConectionError('Error de conexión con la base de datos.');
  }
}

async function findById(id) {
  try {
    const doc = await tasksCollection.doc(id).get();

    if (!doc.exists) return null;

    return { id: doc.id, ...doc.data() };
  } catch (error) {
    console.error("Error al obtener la tarea:", error);
    throw new ConectionError('Error de conexión con la base de datos.');
  }
}

async function addTask(data) {

  const newTask = {
    title: data.title,
    description: data.description || "",
    completed: false
  };

  try {
    validateTask(newTask);
  } catch (error) {
    throw new ValidationError(error.message);
  }

  try {
    const docRef = await tasksCollection.add(newTask);
    return { id: docRef.id, ...newTask };
  } catch (error) {
    console.error("Error al agregar la tarea:", error);
    throw new ConectionError('Error de conexión con la base de datos.');
  }
}

async function updateTask(id, data) {

  try {
    const docRef = tasksCollection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) return null;

    const updatedTask = {
      title: typeof data.title === "undefined" ? doc.data().title : data.title,
      description: typeof data.description === "undefined" ? doc.data().description : data.description,
      completed: typeof data.completed === "undefined" ? doc.data().completed : Boolean(data.completed),
    };

    await docRef.update(updatedTask);
    return { id: doc.id, ...updatedTask };

  } catch (error) {
    console.error("Error al actualizar la tarea:", error);
    throw new ConectionError('Error de conexión con la base de datos.');
  }
}

async function deleteTask(id) {
  try {
    const docRef = tasksCollection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) return false;

    await docRef.delete();
    return true;

  } catch (error) {
    console.error("Error al eliminar la tarea:", error);
    throw new ConectionError('Error de conexión con la base de datos.');
  }
}

module.exports = {
  findAll,
  findById,
  addTask,
  updateTask,
  deleteTask,
};
