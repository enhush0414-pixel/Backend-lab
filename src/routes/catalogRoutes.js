const express = require('express');
const controller = require('../controllers/catalogController');
const validate = require('../middleware/validate');
function buildRoutes(resource) {
  const router = express.Router();
  router.get('/', controller.list(resource));
  router.get('/:id', controller.getOne(resource));
  router.post('/', validate(resource), controller.create(resource));
  router.patch('/:id', validate(resource), controller.update(resource));
  router.delete('/:id', controller.remove(resource));
  return router;
}
module.exports = buildRoutes;
