let wasFist = false;

const hands = new Hands({
    locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7
});

hands.onResults(res => {
    if (res.multiHandLandmarks && res.multiHandLandmarks[0]) {
        const lm = res.multiHandLandmarks[0];

        particleSystem.rotation.y = (lm[9].x - 0.5) * 4;
        particleSystem.rotation.x = (lm[9].y - 0.5) * 4;

        const isFist = (lm[8].y > lm[5].y) && (lm[12].y > lm[9].y);

        if (isFist && !wasFist) {
            currentShapeIndex = (currentShapeIndex + 1) % shapes.length;
            calculateTargetShape(shapes[currentShapeIndex]);
            wasFist = true;
            document.getElementById('handStatus').innerText = "KOMUT İŞLENDİ";
        } else if (!isFist) {
            wasFist = false;
            document.getElementById('handStatus').innerText = "EL TAKİPTE";
        }
    } else {
        document.getElementById('handStatus').innerText = "EL ARANIYOR...";
    }
});
