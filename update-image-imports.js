// Script para actualizar imports de imágenes a rutas absolutas en /images/
// Ejecuta: node update-image-imports.js

const fs = require('fs');
const path = require('path');

const COMPONENTS_DIR = path.join(__dirname, 'backend', 'resources', 'js', 'components');
const exts = ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.ico'];

function processFile(filePath) {
  let code = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Buscar imports de imágenes
  code = code.replace(/import\s+(\w+)\s+from\s+['"](\.\.\/assets\/(.+?\.(?:jpg|jpeg|png|webp|svg|ico)))['"];?/gi, (match, varName, relPath, fileName) => {
    // Reemplazar uso de la variable por la ruta absoluta
    const regexVar = new RegExp(varName, 'g');
    code = code.replace(regexVar, `'/images/${fileName}'`);
    changed = true;
    return '';
  });

  if (changed) {
    fs.writeFileSync(filePath, code, 'utf8');
    console.log('Actualizado:', filePath);
  }
}

function walk(dir) {
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      walk(full);
    } else if (exts.includes(path.extname(full)) === false && full.endsWith('.jsx')) {
      processFile(full);
    }
  });
}

walk(COMPONENTS_DIR);
console.log('¡Actualización de imports de imágenes completada!');
