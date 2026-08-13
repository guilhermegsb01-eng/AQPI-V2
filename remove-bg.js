const fs = require('fs');
const { PNG } = require('pngjs');

function colorDist(r1, g1, b1, r2, g2, b2) {
    return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
}

function processImage(filePath) {
    if (!fs.existsSync(filePath)) return;
    console.log(`Processing ${filePath}...`);
    
    try {
        const data = fs.readFileSync(filePath);
        const png = PNG.sync.read(data);
        
        const w = png.width;
        const h = png.height;
        const idx = (x, y) => (w * y + x) << 2;
        
        const queue = [];
        const visited = new Uint8Array(w * h);
        
        const isBg = (x, y) => {
            const i = idx(x, y);
            return colorDist(png.data[i], png.data[i+1], png.data[i+2], 255, 255, 255) < 120; // more tolerant for off-white
        };

        for (let x = 0; x < w; x++) {
            if (isBg(x, 0)) { queue.push({x, y: 0}); visited[x] = 1; }
            if (isBg(x, h-1)) { queue.push({x, y: h-1}); visited[w * (h-1) + x] = 1; }
        }
        for (let y = 0; y < h; y++) {
            if (isBg(0, y)) { queue.push({x: 0, y}); visited[w * y] = 1; }
            if (isBg(w-1, y)) { queue.push({x: w-1, y}); visited[w * y + w-1] = 1; }
        }
        
        let head = 0;
        while (head < queue.length) {
            const {x, y} = queue[head++];
            
            const i = idx(x, y);
            png.data[i] = 0;
            png.data[i+1] = 0;
            png.data[i+2] = 0;
            png.data[i+3] = 0; // transparent
            
            const neighbors = [
                {x: x+1, y: y}, {x: x-1, y: y},
                {x: x, y: y+1}, {x: x, y: y-1}
            ];
            
            for (const n of neighbors) {
                if (n.x >= 0 && n.x < w && n.y >= 0 && n.y < h) {
                    const vi = w * n.y + n.x;
                    if (!visited[vi] && isBg(n.x, n.y)) {
                        visited[vi] = 1;
                        queue.push(n);
                    }
                }
            }
        }
        
        const outBuffer = PNG.sync.write(png);
        fs.writeFileSync(filePath, outBuffer);
        console.log(`Saved ${filePath}`);
    } catch (e) {
        console.log(`Error processing ${filePath}:`, e.message);
    }
}

const files = [
    'public/images/hero-illustration.png',
    'public/images/verminha-passo1.png',
    'public/images/verminha-passo2.png',
    'public/images/verminha-passo3.png',
    'public/images/verminha-passo4.png',
    'public/images/verminha-404.png'
];

files.forEach(processImage);
