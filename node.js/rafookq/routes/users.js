var express = require('express');
var router = express.Router();
var User = require('../models/user');
router.post("/registration", (req, res) => {
  User.findOne({ username: req.body.username })
    .then(async(data)=>{
      if (data) {
        res.send({ "status": "user already existed" })
      }
      else {
        User.create(
          {
            ...req.body,
            password: await bcrypt.hash(req.body.password, 10)
          }
            .then(() => res.send({ "status": "user registration successful" }))
            .catch((err) => console.log(err))
        )
      }
    })
})

/* GET users listing. */
//router.get('/', function(req, res, next) {
// res.send('respond with a resource');
//});

//module.exports = router;
