const lyrics = [
        {time: 0, text: "♪♫♪♫♪♫♪♫♪♫♪♫♪"},
        {time: 13, text: "Sintang Paaralan"},
        {time: 15, text: "Tanglaw ka ng bayan"},
        {time: 18, text: "Pandayan ng isip ng kabataan"},
        {time: 24, text: "Kami ay dumating nang salat sa yaman"},
        {time: 29, text: "Hanap na dunong ay iyong alay"},
        {time: 35, text: "Ang layunin mong makatao"},
        {time: 41, text: "Dinarangal ang Pilipino"},
        {time: 48, text: "Ang iyong aral, diwa, adhikang taglay"},
        {time: 53, text: "PUP, aming gabay"},
        {time: 56, text: "Paaralang dakila"},
        {time: 62, text: "PUP, pinagpala"},
        {time: 69, text: "Gagamitin ang karunungan"},
        {time: 75, text: "Mula sa iyo, para sa bayan"},
        {time: 80, text: "Ang iyong aral, diwa, adhikang taglay"},
        {time: 86, text: "PUP, aming gabay"},
        {time: 89, text: "Paaralang dakila"},
        {time: 95, text: "PUP, pinagpala"},
        {time: 104, text: "..."}
    ];

const container = document.getElementById('container');
const audio = document.getElementById('player');

lyrics.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'lyric-line';
    div.id = `line-${index}`;
    div.textContent = item.text;
    container.appendChild(div);
});

audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    let currentIndex = 0;
    for (let i = 0; i < lyrics.length; i++) {
        if (currentTime >= lyrics[i].time) {
            currentIndex = i;
        } else {
            break;
        }
    }

    const lyricLines = document.querySelectorAll('.lyric-line');
    lyricLines.forEach(line => line.classList.remove('active'));
    
    const activeLine = document.getElementById(`line-${currentIndex}`);
    if (activeLine) {
        activeLine.classList.add('active');
        const offset = activeLine.offsetTop;
        container.style.transform = `translateY(-${offset}px)`;
    }
});

const lyricsLink = document.getElementById('lyrics-link')
lyricsLink.addEventListener('click', () =>{
    window.open('https://www.pup.edu.ph/about/hymn','_blank')
})

const videoLink = document.getElementById('video-link')
videoLink.addEventListener('click', () => {
    window.open('https://youtu.be/Yib_s5UeGvc?si=GzKFgSgREOQrfXWV', '_blank')
})