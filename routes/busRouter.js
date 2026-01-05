const express = require('express')
const router = express.Router();
const busCotroller = require('../controller/busController')

router.get("/available",busCotroller.availableBus)
router.get("/:id",busCotroller.getBus)
router.post("/",busCotroller.addBus)

module.exports = router;