const express = require('express');
const authRoutes = require('./authRoutes');
const kycRoutes = require('./kycRoutes');
const walletRoutes = require('./walletRoutes');

const router = express.Router();

router.use(authRoutes);
router.use(kycRoutes);
router.use(walletRoutes);

module.exports = router;
