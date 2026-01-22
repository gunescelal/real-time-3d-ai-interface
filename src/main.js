document.getElementById('startBtn').addEventListener('click', async () => {
    document.getElementById('startBtn').style.display = 'none';

    initThree();
    animate();

    const cam = new Camera(document.getElementById('webcam'), {
        onFrame: async () => {
            await hands.send({ image: document.getElementById('webcam') });
        },
        width: 640,
        height: 480
    });

    cam.start();
    document.getElementById('handStatus').innerText = "SİSTEM AKTİF";
});
