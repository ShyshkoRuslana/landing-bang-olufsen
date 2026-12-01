import vituum from 'vituum'
import pug from '@vituum/vite-plugin-pug'
import path from 'path'
import fs from 'fs'

export default {
    base: './',
    plugins: [
        vituum({
            pages: {
                dir: './src/pages',
                normalizeBasePath: true,
            },
            imports: {
                filenamePattern: {
                    '+.css': [],
                    '+.scss': [],
                },
            },
        }),
        pug({ root: './src' }),
        {
            name: 'rename-pug-html',
            closeBundle() {
                const oldPath = path.resolve(import.meta.dirname, 'dist/index.pug.html')
                const newPath = path.resolve(import.meta.dirname, 'dist/index.html')
                if (fs.existsSync(oldPath)) {
                    fs.renameSync(oldPath, newPath)
                }
            },
        },
    ],
    build: {
        rollupOptions: {
            input: ['./src/pages/index.pug'],
        },
    },
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, 'src'),
            '@assets': path.resolve(import.meta.dirname, 'src/assets'),
        },
    },
}