// Script para comprimir todas las imágenes en public/images usando sharp
// Instala sharp primero: npm install sharp

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const imagesDir = path.join(__dirname, 'backend', 'public', 'images');

const compressImage = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  const buffer = fs.readFileSync(filePath);
  let pipeline = sharp(buffer);

  if (ext === '.jpg' || ext === '.jpeg') {
    pipeline = pipeline.jpeg({ quality: 70 }); // Ajusta la calidad (0-100)
  } else if (ext === '.png') {
    pipeline = pipeline.png({ compressionLevel: 9 }); // Máxima compresión
  } else if (ext === '.webp') {
    pipeline = pipeline.webp({ quality: 70 });
  } else {
    return; // Ignora otros formatos
  }

  const outputBuffer = await pipeline.toBuffer();
  fs.writeFileSync(filePath, outputBuffer);
  console.log(`Comprimida: ${filePath}`);
};

const processDir = (dir) => {
  fs.readdirSync(dir).forEach((file) => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else {
      compressImage(fullPath).catch(console.error);
    }
  });
};

processDir(imagesDir);
console.log('Compresión de imágenes iniciada.');
