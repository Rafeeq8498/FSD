var express = require('express');
var router = express.Router();
router.use(express.json())
var users = require('../models/user');
var bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
var nodemailer = require('nodemailer')
router.post("/registration", async (req, res) => {
  try {
    const data = await users.findOne({ username: req.body.username });

    if (data) {
      return res.send({ status: "user already existed" });
    }

    await users.create({
      username: req.body.username,
      email: req.body.email,
      password: await bcrypt.hash(req.body.password, 10)
    });

    // Create transporter
    var transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'rafweeqshaik@gmail.com',
        pass: 'YOUR_APP_PASSWORD' // use Gmail App Password
      }
    });

    // Mail options
    var mailOptions = {
      from: 'rafweeqshaik@gmail.com',
      to: req.body.email,
      subject: 'Registration successful',
      text: `Hey ${req.body.username}, your registration with DRF is successful.`
    };

    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        console.log(err);
      } else {
        console.log("Email sent: " + info.response);
      }
    });

    res.send({ status: "user registration successful" });

  } catch (err) {
    console.log(err);
    res.status(500).send({ status: "error" });
  }
});

router.post("/login", (req, res) => {
  User.findOne({ username: req.body.username })
    .then(async (dbuser) => {
      if (dbuser) {
        if (await bcrypt.compare(req.body.password.dbuser.password)) {
          const jwttoken = jwt.sign({ userId: dbuser._id }, process.env.SECRET, { expiresIn: '1h' });
          res.send({
            "status": "Login Success",
            "token": jwttoken, "userId": dbuser._id,
            "role": dbuser.role
          })
        }
        else {
          res.send({ "status": "Incorrect username/password" })
        }
      }
      else {
        res.send({ "status": "user not found" })
      }
    })
})
