const fs = require('fs-extra');
const path = require('path');
const convert = require('heic-convert');

async function convertHeicToJpg() {
    const inputDir = path.join(__dirname, 'public', 'assets', 'products');
    const files = await fs.readdir(inputDir);
    const heicFiles = files.filter(f => f.toLowerCase().endsWith('.heic'));

    for (const file of heicFiles) {
        const inputPath = path.join(inputDir, file);
        const outputPath = path.join(inputDir, file.replace(/\.heic$/i, '.jpg'));

        console.log(`Converting ${file}...`);
        try {
            const inputBuffer = await fs.readFile(inputPath);
            const outputBuffer = await convert({
                buffer: inputBuffer,
                format: 'JPEG',
                quality: 1
            });

            await fs.writeFile(outputPath, outputBuffer);
            console.log(`Success: ${outputPath}`);
        } catch (err) {
            console.error(`Error converting ${file}:`, err);
        }
    }
}

convertHeicToJpg();
