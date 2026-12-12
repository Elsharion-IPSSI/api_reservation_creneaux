const Slot = require('../models/slot.model');

const toResponse = (slot, userId) => ({
  id: slot.id,
  start: slot.start,
  end: slot.end,
  available: slot.reservedBy === null,
  reservedByMe: slot.reservedBy === userId,
});

const getAllSlots = (req, res) => {
  const { available } = req.query;
  if (available !== undefined && available !== 'true' && available !== 'false') {
    return res.status(400).json({ error: "Le paramètre 'available' doit valoir true ou false." });
  }

  let slots = Slot.findAll();
  if (available !== undefined) {
    const wanted = available === 'true';
    slots = slots.filter((slot) => (slot.reservedBy === null) === wanted);
  }

  return res.status(200).json(slots.map((slot) => toResponse(slot, req.userId)));
};

const getSlotById = (req, res) => {
  const slot = Slot.findById(req.slotId);
  if (!slot) {
    return res.status(404).json({ error: 'Créneau introuvable.' });
  }
  return res.status(200).json(toResponse(slot, req.userId));
};

const reserveSlot = (req, res) => {
  const slot = Slot.findById(req.slotId);
  if (!slot) {
    return res.status(404).json({ error: 'Créneau introuvable.' });
  }
  if (slot.reservedBy !== null) {
    return res.status(409).json({ error: 'Ce créneau est déjà réservé.' });
  }

  Slot.reserve(slot, req.userId);
  return res.status(201).json({
    message: 'Créneau réservé avec succès.',
    slot: toResponse(slot, req.userId),
  });
};

module.exports = { getAllSlots, getSlotById, reserveSlot };