const express = require("express");
const router = express.Router();
const authcontrollers = require("../controllers/auth-controller");
const {signUpSchema, logInSchema}= require("../validators/auth-valideter");

const {validateSignUP, validateLogin} = require("../middlewares/validate-middleware");



// router.get("/", (req, res) => {

//     res.status(200).send("welcome to the mern stak using routing");
// });

router.route("/").get(authcontrollers.home);
router
  .route("/register")
  .post(validateSignUP(signUpSchema), authcontrollers.register);
router.route("/login").post(validateLogin(logInSchema),authcontrollers.login);

module.exports = router;
