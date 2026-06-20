const mongoose = require('mongoose');

const MONGO_URI = 'mongodb+srv://dinilrandika05:DgpSu96TNnpd8Ryi@cluster0.xphn5.mongodb.net/?appName=Cluster0';

mongoose.connect(MONGO_URI).then(async () => {
    const users = await mongoose.connection.db.collection('users').find({}).toArray();
    console.log(`Found ${users.length} users in 'test' db.`);
    
    // check 'skillmatchlk' db too
    const db2 = mongoose.connection.client.db('skillmatchlk');
    const users2 = await db2.collection('users').find({}).toArray();
    console.log(`Found ${users2.length} users in 'skillmatchlk' db.`);
    
    process.exit(0);
}).catch(err => {
    console.error(err);
    process.exit(1);
});
