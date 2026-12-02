const express = require('express');
const { renderList, renderRawJson } = require('../controllers/product-controller')
const { checkIdMiddleware } = require('../middlewares/product-middleware')
const router = express.Router();

router.get('/', renderList);
router.get('/:id', checkIdMiddleware, renderList)
// accessible via /products/raw
router.get('/raw', renderRawJson)

module.exports = router; // en ESM export default router
