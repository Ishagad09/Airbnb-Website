const express = require("express");
const router = express.Router();
const cloudinary = require("cloudinary").v2;
const multer = require('multer')

const upload = multer({ dest: '/tmp'})

router.get('/', (req, res) => {
    res.status(200).json({
        greetings: 'Hello from Airbnb-clone api'
    });
});

// upload photo using image url
router.post('/upload-by-link', async(req, res) => {
    try {
        const {link} = req.body;
        let result = await cloudinary.uploader.upload(link, {
            folder: 'Airbnb/Places'
        });
        res.json(result.secure_url);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
})