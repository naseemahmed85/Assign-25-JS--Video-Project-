
let htmlContent = ` 
        <h1>Video Project</h1>
    <div>
        <video src="./assets/video3.mp4"  autoplay loop id="bgVideo" ></video>
    </div>
        <button id="btn">Pause</button>`;


        document.body.innerHTML = htmlContent;

        const btn = document.getElementById('btn');
        const video = document.getElementById('bgVideo');

        btn.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                btn.textContent = 'Pause';
            } else {
                video.pause();
                btn.textContent = 'Play';
            }
        })