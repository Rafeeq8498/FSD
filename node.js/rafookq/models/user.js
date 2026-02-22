var mongoose = require('mongoose');

var UserSchema = mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true }
});

var User = mongoose.model('user', UserSchema);

module.exports = User;
