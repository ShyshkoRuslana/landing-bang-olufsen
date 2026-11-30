import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const inputDir = 'src/assets/images/raw';
const outputDir = 'src/assets/images';
const widths = [480, 768, 1260];

if (!fs.existsSync(inputDir)) {
    fs.mkdirSync(inputDir, { recursive: true });
    console.log(`Поклади вихідні 2x фото у папку ${inputDir} і запусти скрипт ще раз.`);
    process.exit(0);
}

const files = fs.readdirSync(inputDir).filter((file) => /\.(jpe?g|png)$/i.test(file));

for (const file of files) {
    const name = path.parse(file).name;
    const inputPath = path.join(inputDir, file);
    const metadata = await sharp(inputPath).metadata();

    for (const width of widths) {
        if (metadata.width && metadata.width < width) continue;

        const resized = sharp(inputPath).resize({ width });

        await resized.clone().avif({ quality: 65 }).toFile(path.join(outputDir, `${name}-${width}.avif`));
        await resized.clone().webp({ quality: 80 }).toFile(path.join(outputDir, `${name}-${width}.webp`));
        await resized.clone().jpeg({ quality: 82 }).toFile(path.join(outputDir, `${name}-${width}.jpg`));
    }

    console.log(`Оброблено: ${file}`);
}