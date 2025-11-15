const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    }
});

// Model name MUST be singular: "User"
const UserModel = mongoose.model("UserModel", UserSchema);

// Export the model correctly
module.exports = UserModel;
