function generateTextParticles(text) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 100;

    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, 400, 100);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 80px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 200, 50);

    const data = ctx.getImageData(0, 0, 400, 100).data;
    textCoordinates = [];

    for (let y = 0; y < 100; y += 2) {
        for (let x = 0; x < 400; x += 2) {
            if (data[(y * 400 + x) * 4] > 128) {
                textCoordinates.push({
                    x: (x / 400) * 10 - 5,
                    y: -((y / 100) * 3 - 1.5)
                });
            }
        }
    }
}

generateTextParticles("CELAL");

function calculateTargetShape(shape) {
    document.getElementById('shapeText').innerText = shape.replace('_', ' ').toUpperCase();
    const colors = particleSystem.geometry.attributes.color.array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        let x, y, z;

        if (shape === 'celal') {
            const c = textCoordinates[i % textCoordinates.length] || { x: 0, y: 0 };
            x = c.x;
            y = c.y;
            z = (Math.random() - 0.5) * 0.5;
            colors[i3] = 1;
            colors[i3 + 1] = 0.6;
            colors[i3 + 2] = 0;
        }
        else if (shape === 'cyber_torus') {
    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;
    x = (2 + 0.5 * Math.cos(v)) * Math.cos(u);
    y = (2 + 0.5 * Math.cos(v)) * Math.sin(u);
    z = 0.5 * Math.sin(v);
    colors[i3] = 0;
    colors[i3 + 1] = 1;
    colors[i3 + 2] = 1;
}

else if (shape === 'starburst') {
    const r = Math.random() * 4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    x = r * Math.sin(phi) * Math.cos(theta);
    y = r * Math.sin(phi) * Math.sin(theta);
    z = r * Math.cos(phi);
    colors[i3] = 1;
    colors[i3 + 1] = 1;
    colors[i3 + 2] = 1;
}

else if (shape === 'blackhole') {
    const angle = i * 0.1;
    const radius = 5 / (1 + i * 0.005);
    x = radius * Math.cos(angle);
    z = radius * Math.sin(angle);
    y = Math.pow(radius, 2) * 0.1 - 2;
    colors[i3] = 0.5;
    colors[i3 + 1] = 0;
    colors[i3 + 2] = 1;
}

else if (shape === 'saturn') {
    if (i < PARTICLE_COUNT * 0.5) {
        const phi = Math.acos(-1 + (2 * i) / (PARTICLE_COUNT * 0.5));
        const theta = Math.sqrt(PARTICLE_COUNT * 0.5 * Math.PI) * phi;
        x = 1.5 * Math.cos(theta) * Math.sin(phi);
        y = 1.5 * Math.sin(theta) * Math.sin(phi);
        z = 1.5 * Math.cos(phi);
    } else {
        const a = Math.random() * Math.PI * 2;
        const d = 2.2 + Math.random() * 0.8;
        x = Math.cos(a) * d;
        z = Math.sin(a) * d;
        y = (Math.random() - 0.5) * 0.1;
    }
    colors[i3] = 1;
    colors[i3 + 1] = 0.9;
    colors[i3 + 2] = 0.5;
}

else if (shape === 'heart') {
    const p = Math.random() * Math.PI * 2;
    x = 0.15 * (16 * Math.pow(Math.sin(p), 3));
    y = 0.15 * (
        13 * Math.cos(p)
        - 5 * Math.cos(2 * p)
        - 2 * Math.cos(3 * p)
        - Math.cos(4 * p)
    ) + 0.5;
    z = (Math.random() - 0.5) * Math.sin(p);
    colors[i3] = 1;
    colors[i3 + 1] = 0;
    colors[i3 + 2] = 0.3;
}
targetPositions[i3]     = x;
targetPositions[i3 + 1] = y;
targetPositions[i3 + 2] = z;

    }

    particleSystem.geometry.attributes.color.needsUpdate = true;
}
