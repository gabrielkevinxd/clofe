const fs = require('fs-extra');
const path = require('path');

async function renameFrames() {
    const dir = path.join(__dirname, 'public', 'assets', 'video-sequence');
    const files = await fs.readdir(dir);

    for (const file of files) {
        if (file.includes('processed_Pascoa')) {
            // Find the number part (last 3 digits before extension)
            const match = file.match(/_(\d{3})\.jpg$/);
            if (match) {
                const num = match[1];
                const oldPath = path.join(dir, file);
                const newPath = path.join(dir, `frame_${num}.jpg`);

                console.log(`Renaming ${file} to frame_${num}.jpg`);
                await fs.rename(oldPath, newPath);
            }
        }
    }
}

renameFrames();
