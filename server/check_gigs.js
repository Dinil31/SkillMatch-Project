const mongoose = require('mongoose');
const User = require('./models/User');
const Gig = require('./models/Gig');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        const users = await User.find({ name: /Dinil/i });
        console.log("Users found:");
        for (const u of users) {
            console.log(`User: ${u.name} | ID: ${u._id}`);
            const gigs = await Gig.find({ workerId: u._id });
            console.log(`Gigs for ${u.name}:`, gigs.length);
        }
    } catch(e) {
        console.error(e);
    }
    mongoose.disconnect();
});
