const express = require("express");
const Item = require("../models/Item");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ADD ITEM
router.post("/", protect, async (req, res) => {
  try {
    const item = await Item.create({
      ...req.body,
      user: req.user.id
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json(error);
  }
});

// GET ALL ITEMS
router.get("/", async (req, res) => {
  const items = await Item.find().populate("user", "name email");
  res.json(items);
});

// GET ITEM BY ID
router.get("/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
});

// UPDATE ITEM
router.put("/:id", protect, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});

// DELETE ITEM
router.delete("/:id", protect, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  await item.deleteOne();
  res.json({ message: "Deleted" });
});

// SEARCH
router.get("/search", async (req, res) => {
  const { name } = req.query;

  const items = await Item.find({
    itemName: { $regex: name, $options: "i" }
  });

  res.json(items);
});

module.exports = router;