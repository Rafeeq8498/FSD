var mongoose = require('mongoose');

var UserSchema = mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  role: { type: String, default: 'user' }
});

var User = mongoose.model('user', UserSchema);

module.exports = User;
