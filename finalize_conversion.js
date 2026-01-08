const fs = require('fs');
const path = require('path');

function moveRecursive(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            moveRecursive(srcPath, destPath);
        } else {
            // Copy file
            fs.copyFileSync(srcPath, destPath);
            console.log(`Copied ${destPath}`);

            // Determine original file to delete
            // If dest is .jsx, orig might be .tsx
            let origPath = null;
            if (destPath.endsWith('.jsx')) {
                const tsxPath = destPath.slice(0, -4) + '.tsx';
                // Check relative path in src to ensure we match correct file structure
                if (fs.existsSync(tsxPath)) origPath = tsxPath;
            } else if (destPath.endsWith('.js')) {
                // tsc might emit .js for .ts files
                const tsPath = destPath.slice(0, -3) + '.ts';
                if (fs.existsSync(tsPath)) origPath = tsPath;
                else {
                    // Check if it was .tsx but emitted as .js (unlikely with preserve but possible)
                    const tsxPath = destPath.slice(0, -3) + '.tsx';
                    if (fs.existsSync(tsxPath)) origPath = tsxPath;
                }
            }

            if (origPath) {
                fs.unlinkSync(origPath);
                console.log(`Deleted ${origPath}`);
            }
        }
    }
}

try {
    moveRecursive('temp_dist/src', 'src');
    console.log('Conversion successful. Finalizing...');
} catch (e) {
    console.error('Error during conversion:', e);
    process.exit(1);
}
