const {ValidationError} = require('./errors');

const validateTask = ({title } = {}) => {
    if (!title) throw new ValidationError('El título es obligatorio.');
    if (typeof title !== 'string') throw new ValidationError('El título debe ser una cadena de texto.');
};

module.exports = {
    validateTask
};