// // scripts/seed.js
// require('dotenv').config();
// const mongoose = require('mongoose');
// const jwt = require('jsonwebtoken');
// const connectDB = require('../config/db');
// const User = require('../models/User');
// const Draft = require('../models/Draft');

// const run = async () => {
//   await connectDB();
//   // create user
//   const user = new User({
//     name: 'Seed User',
//     email: `seed+${Date.now()}@example.com`,
//   });
//   await user.save();

//   // create draft
//   const draft = new Draft({
//     title: 'Seed Draft',
//     content: 'This is a seed draft for testing comments.',
//     author: user._id,
//   });
//   await draft.save();

//   // create JWT
//   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

//   console.log('=== SEED COMPLETE ===');
//   console.log('userId:', user._id.toString());
//   console.log('draftId:', draft._id.toString());
//   console.log('JWT token (use as Authorization: Bearer <token>):\n', token);
//   process.exit(0);
// };

// run().catch(err => {
//   console.error(err);
//   process.exit(1);
// });

// scripts/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const connectDB = require('../config/db');
const User = require('../models/User');
const Draft = require('../models/Draft');

const run = async () => {
  try {
    await connectDB();

    // ✅ create user with dummy password
    const user = new User({
      name: 'Seed User',
      email: `seed+${Date.now()}@example.com`,
      password: 'seedpassword123', // required field
    });
    await user.save();

    // ✅ create draft authored by the seed user
    const draft = new Draft({
      title: 'Seed Draft',
      content: 'This is a seed draft for testing comments.',
      author: user._id,
    });
    await draft.save();

    // ✅ create JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    console.log('=== SEED COMPLETE ===');
    console.log('userId:', user._id.toString());
    console.log('draftId:', draft._id.toString());
    console.log('JWT token (use as Authorization: Bearer <token>):\n', token);

    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding data:', err);
    process.exit(1);
  }
};

run();
