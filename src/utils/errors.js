const createErrorFactory = require('./errorFactory').createErrorFactory;

/* ===== Creación y exportación de Diferentes clases de error ===== */
const ConnectionError = createErrorFactory('ConnectionError');
const ValidationError = createErrorFactory('ValidationError');
const AuthError = createErrorFactory('AuthError');
const NotFoundError = createErrorFactory('NotFoundError');

module.exports = {
  ConnectionError,
  ValidationError,
  AuthError,
  NotFoundError,
};