const User = require("../models/User");

// Generate a simple anonymous user ID like user_1234
const generateAnonymousId = () => {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `user_${randomPart}`;
};

exports.createAnonymousUser = async (req, res) => {
  try {
    let anonymousId = generateAnonymousId();

    // Ensure uniqueness by regenerating if collision occurs
    // In practice, collisions are rare with a small user base
    // but this check keeps IDs unique.
    // Limit attempts to avoid infinite loops.
    for (let i = 0; i < 5; i++) {
      const existing = await User.findOne({ anonymousId });
      if (!existing) break;
      anonymousId = generateAnonymousId();
    }

    const user = await User.create({ anonymousId });
    return res.status(201).json(user);
  } catch (error) {
    console.error("Error creating anonymous user:", error);
    return res
      .status(500)
      .json({ message: "Failed to create anonymous user" });
  }
};

