const validateSlotId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "L'identifiant du créneau doit être un entier positif." });
  }
  req.slotId = id;
  next();
};

module.exports = validateSlotId;