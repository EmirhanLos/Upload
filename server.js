const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();
const port = 3000;

// Dosya yükleme ayarları
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Statik dosyaları sun
app.use(express.static('public'));
app.use('/downloads', express.static('uploads'));

// Dosya yükleme endpoint'i
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('Dosya yüklenemedi.');
  }
  
  const fileUrl = `${req.protocol}://${req.get('host')}/downloads/${req.file.filename}`;
  res.json({ url: fileUrl });
});

app.listen(port, () => {
  console.log(`Sunucu http://localhost:${port} adresinde çalışıyor`);
});
