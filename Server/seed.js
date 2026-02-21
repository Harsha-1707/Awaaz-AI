const mongoose = require("mongoose");
const User = require("./models/userModel");
require("dotenv").config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/IIITLU");
    
    // Clear existing users to avoid duplicates in this specific step
    await User.deleteMany({ username: { $in: ["admin_super", "citizen_super"] } });

    const users = [
      {
        username: "admin_super",
        email: "admin@awaaz.ai",
        password: "AdminSuperPassword123",
        role: "admin"
      },
      {
        username: "citizen_super",
        email: "citizen@awaaz.ai",
        password: "CitizenSuperPassword123",
        role: "citizen"
      }
    ];

    for (const u of users) {
      const newUser = new User(u);
      await newUser.save();
      console.log(`✅ Created Super User: ${u.username} (${u.role})`);
    }

    console.log("Seeding complete. Use these credentials to login.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding Error:", err);
    process.exit(1);
  }
};

seedUsers();
