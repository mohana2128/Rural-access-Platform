const User = require('../models/User');

exports.updateProfile = async (req, res) => {
  const { name, phone } = req.body;
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, phone },
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: "Profile update failed" });
  }
};
