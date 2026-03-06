const express = require('express');
const router = express.Router();
const User = require('../schemas/users'); // Gọi cái khuôn vừa tạo ở Bước 1

// --- PHẦN 1: C R U D ---

// Get All (Lấy tất cả user chưa bị xoá)
router.get('/', async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false }).populate('role');
        res.json(users);
    } catch (err) { res.status(500).json(err); }
});

// Get theo ID
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).populate('role');
        res.json(user);
    } catch (err) { res.status(404).json({ message: "Không tìm thấy" }); }
});

// Xoá mềm (Update isDeleted = true)
router.delete('/:id', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.json({ message: "Đã xoá mềm thành công" });
    } catch (err) { res.status(500).json(err); }
});

// --- PHẦN 2 & 3: ENABLE / DISABLE ---

// Post /enable: Chuyển status -> true
router.post('/enable', async (req, res) => {
    const { email, username } = req.body;
    const user = await User.findOneAndUpdate(
        { email, username }, { status: true }, { new: true }
    );
    if (user) res.json({ message: "Đã kích hoạt", user });
    else res.status(404).json({ message: "Sai thông tin email/username" });
});

// Post /disable: Chuyển status -> false
router.post('/disable', async (req, res) => {
    const { email, username } = req.body;
    const user = await User.findOneAndUpdate(
        { email, username }, { status: false }, { new: true }
    ); 
    if (user) res.json({ message: "Đã vô hiệu hoá", user });
    else res.status(404).json({ message: "Sai thông tin email/username" });
});

module.exports = router;