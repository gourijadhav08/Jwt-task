require('dotenv').config();
const mongoose = require('mongoose');

async function dropCollection() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');
        
        // Drop the users collection
        await mongoose.connection.collection('users').drop();
        console.log('Successfully dropped the users collection!');
        
    } catch (error) {
        if (error.code === 26) {
            console.log('Collection already dropped or does not exist (this is fine!)');
        } else {
            console.error('Error:', error);
        }
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from DB');
    }
}

dropCollection();
