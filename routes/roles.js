const express = require('express');
const router = express.Router();
const Role = require('../schemas/roles'); // File mình đã bảo bạn tạo ở schemas/

// Lấy tất cả các Role
router.get('/', async (req, res) => {
    const roles = await Role.find({});
    res.json(roles);
});

// Tạo Role mới
router.post('/', async (req, res) => {
    const newRole = new Role(req.body);
    await newRole.save();
    res.status(201).json(newRole);
});

module.exports = router;