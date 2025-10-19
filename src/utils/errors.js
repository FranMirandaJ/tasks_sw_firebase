const createErrorFactory = require('./errorFactory').createErrorFactory;

/* ===== Creación y exportación de Diferentes clases de error ===== */
const ConectionError = createErrorFactory('ConectionError');
const ValidationError = createErrorFactory('ValidationError');
const AuthError = createErrorFactory('AuthError');
const NotFoundError = createErrorFactory('NotFoundError');

module.exports = {
  ConectionError,
  ValidationError,
  AuthError,
  NotFoundError,
};