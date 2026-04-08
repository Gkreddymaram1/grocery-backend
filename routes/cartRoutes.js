const controller = require("../controller/cartController")

const express = require("express")

const  email=require("../midleware/emailMiddleware")

const  router = express.Router()

router.post("/add-to-card",email.emailMiddleware,controller.addTocart)
router.get("/cart-details",email.emailMiddleware,controller.getCartItems)
router.put("/Cart-Upadate",email.emailMiddleware,controller.updateQuantity)
router.put("/Cart-Detate",email.emailMiddleware,controller.removeFromCart)
module.exports=router