const express = require('express');
const router = express.Router();

const validateSlotId = require('../middlewares/validateSlotId.middleware');
const slotsController = require('../controllers/slots.controller');

router.get('/', slotsController.getAllSlots);
router.get('/:id', validateSlotId, slotsController.getSlotById);
router.post('/:id/reservation', validateSlotId, slotsController.reserveSlot);

module.exports = router;