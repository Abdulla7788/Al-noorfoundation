const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        const adminExists = await User.findOne({ email: 'alnoorfoundation@mpd' });
        
        if (adminExists) {
            await adminExists.deleteOne(); // Re-seed with new password
        }

        await User.create({
            name: 'Pillar Admin',
            email: 'alnoorfoundation@mpd',
            password: 'abdulla@alnoor77',
            role: 'admin'
        });
        console.log('Admin seeded successfully: alnoorfoundation@mpd / abdulla@alnoor77');

        
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedAdmin();
