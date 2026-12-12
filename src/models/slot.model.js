const slots = [
  { id: 1, start: '2026-12-14T09:00:00', end: '2026-12-14T10:00:00', reservedBy: null },
  { id: 2, start: '2026-12-14T10:00:00', end: '2026-12-14T11:00:00', reservedBy: null },
  { id: 3, start: '2026-12-14T11:00:00', end: '2026-12-14T12:00:00', reservedBy: null },
  { id: 4, start: '2026-12-14T14:00:00', end: '2026-12-14T15:00:00', reservedBy: null },
  { id: 5, start: '2026-12-14T15:00:00', end: '2026-12-14T16:00:00', reservedBy: null },
  { id: 6, start: '2026-12-14T16:00:00', end: '2026-12-14T17:00:00', reservedBy: null },
];

const findAll = () => slots;

const findById = (id) => slots.find((slot) => slot.id === id);

const reserve = (slot, userId) => {
  slot.reservedBy = userId;
  return slot;
};

module.exports = { findAll, findById, reserve };