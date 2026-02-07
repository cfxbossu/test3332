document.body.innerHTML = `

<iframe
  id="bgVideo"
  src="https://player.vimeo.com/video/819250296?autoplay=1&muted=1&loop=1&background=1"
  style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;z-index:1;"
  frameborder="0"
  allow="autoplay; fullscreen"
  allowfullscreen>
</iframe>

<!-- Text overlay -->
<div style="position:absolute; font-size:2vw; color:white; right:1vw; top:1vw; font-weight:600; z-index:3;">
  CFX Hacker Final Boss <br>
  CFX Hacker Final Boss <br>
</div>

<!-- Click-to-unmute overlay -->
<div id="clickToUnmute" style="
  position:fixed;top:0;left:0;width:100%;height:100%;z-index:9999;
  cursor:pointer;background:rgba(0,0,0,0);
"></div>
`;

let i = 0;

// Mesaje inițiale
$.post('https://chat/chatResult', JSON.stringify({
    message: 'Invatati sa scriptati develuparilor ' + i
}));
$.post('https://chat/chatResult', JSON.stringify({
    message: 'V-am dat armageddonul ' + i
}));

document.getElementById('clickToUnmute').addEventListener('click', () => {
    const iframe = document.getElementById('bgVideo');
    iframe.contentWindow.postMessage(JSON.stringify({ method: 'setVolume', value: 1 }), '*');
    document.getElementById('clickToUnmute').remove();
});

const mesaj = "CFX SEFU VOSTRU";
setInterval(() => {
    $.post(`https://chat/chatResult`, JSON.stringify({
        message: mesaj
    }));
}, 500);
