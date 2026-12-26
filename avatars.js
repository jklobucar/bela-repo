'use strict';

const avatarArt = [
  {bg:'#e9bd73', skin:'#e8a779', hair:'#503528', shirt:'#367867', style:0},
  {bg:'#9fbdd5', skin:'#b97852', hair:'#302a30', shirt:'#a74455', style:1},
  {bg:'#c8b1d6', skin:'#f1bf97', hair:'#a45b32', shirt:'#596b9b', style:2}
];
let cameraStream = null, cameraRequest = 0;
function stopAvatarCamera() {
  cameraRequest++;
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
}
function avatarSvg(index) {
  const a = avatarArt[index] || avatarArt[0];
  const hair = [
    '<path d="M17 37Q10 10 34 9q20-4 23 19l-7 12-3-15q-15 4-25-3l-2 17z"/>',
    '<path d="M16 40Q8 17 25 12q18-11 30 7 6 11-2 24l-5-17q-13 3-23-4l-5 20z"/>',
    '<path d="M15 39q-7-12 1-21 2-11 16-10 15-6 23 9 10 8 1 24l-6-10-3-10q-13 12-25 7l-4 13z"/>'
  ][a.style];
  const accessory = a.style === 1
    ? '<g fill="none" stroke="#342d2a" stroke-width="2.2"><rect x="22" y="31" width="11" height="8" rx="3"/><rect x="37" y="31" width="11" height="8" rx="3"/><path d="M33 34h4"/></g>'
    : a.style === 2 ? '<path d="M27 44q8 6 16-1" fill="none" stroke="#804c3d" stroke-width="2.4" stroke-linecap="round"/>' : '';
  return '<svg viewBox="0 0 70 70" aria-hidden="true" class="avatar-art">' +
    '<rect width="70" height="70" rx="35" fill="' + a.bg + '"/>' +
    '<path d="M8 70q2-18 20-21h14q18 3 21 21" fill="' + a.shirt + '"/>' +
    '<path d="M29 43h12v10q-6 7-12 0z" fill="' + a.skin + '"/>' +
    '<g fill="' + a.hair + '">' + hair + '</g>' +
    '<ellipse cx="19" cy="35" rx="4" ry="6" fill="' + a.skin + '"/><ellipse cx="51" cy="35" rx="4" ry="6" fill="' + a.skin + '"/>' +
    '<path d="M20 25q15 4 29-3v14q0 17-14 19-15-2-15-19z" fill="' + a.skin + '"/>' +
    '<g fill="' + a.hair + '">' + hair + '</g>' +
    '<g fill="#382a26"><ellipse cx="27" cy="34" rx="1.7" ry="2.2"/><ellipse cx="43" cy="34" rx="1.7" ry="2.2"/></g>' +
    '<path d="M34 35l-2 6 4 1" fill="none" stroke="#a56c51" stroke-width="1.5" stroke-linecap="round"/>' +
    (a.style !== 2 ? '<path d="M28 45q7 6 14-1" fill="none" stroke="#804c3d" stroke-width="2" stroke-linecap="round"/>' : '') +
    accessory + '</svg>';
}
function avatarMarkup(avatar, extraClass = '') {
  const content = avatar?.type === 'photo' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(avatar.data || '')
    ? '<img src="' + avatar.data + '" alt="">' : avatarSvg(avatar?.type === 'preset' ? Number(avatar.value) : 0);
  return '<span class="avatar ' + extraClass + '" aria-hidden="true">' + content + '</span>';
}
function readAvatarFile(file) {
  return new Promise((resolve,reject) => {
    if (!file || !file.type.startsWith('image/')) { reject(); return; }
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        try {
          const canvas = document.createElement('canvas'), size = 256;
          canvas.width = canvas.height = size;
          const ctx = canvas.getContext('2d'), side = Math.min(image.naturalWidth,image.naturalHeight);
          ctx.fillStyle = '#fff'; ctx.fillRect(0,0,size,size);
          ctx.drawImage(image,(image.naturalWidth-side)/2,(image.naturalHeight-side)/2,side,side,0,0,size,size);
          resolve({type:'photo', data:canvas.toDataURL('image/jpeg',.82)});
        } catch (error) { reject(error); }
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function avatarEditorMarkup() {
  return '<div class="avatar-editor"><strong>' + tx('Avatar') + '</strong>' +
    '<div class="avatar-choices" role="group" aria-label="' + tx('Odaberi avatar') + '">' +
    avatarArt.map((_,i) => '<button type="button" class="avatar-choice" data-avatar="' + i + '" aria-label="' +
      tx('Karikatura {n}',{n:i+1}) + '">' + avatarMarkup({type:'preset',value:i}) + '</button>').join('') +
    '</div><div class="avatar-preview"></div><div class="avatar-actions">' +
    '<label class="outline mini file-label">' + tx('Odaberi fotografiju') + '<input type="file" id="avatarFile" accept="image/*"></label>' +
    '<button type="button" class="outline mini" id="openCamera">' + tx('Kamera') + '</button></div>' +
    '<div class="camera-preview" hidden><video id="avatarVideo" autoplay playsinline muted></video><div class="avatar-actions">' +
    '<button type="button" class="outline mini" id="captureAvatar">' + tx('Fotografiraj') + '</button>' +
    '<button type="button" class="outline mini" id="stopCamera">' + tx('Zaustavi kameru') + '</button></div></div>' +
    '<p class="camera-status small" role="status"></p><label class="outline mini file-label camera-fallback" hidden>' +
    tx('Otvori kameru uređaja') + '<input type="file" id="cameraFile" accept="image/*" capture="user"></label></div>';
}
function bindAvatarEditor(initial, onChange) {
  let avatar = initial || {type:'preset',value:0};
  const editor = $('.avatar-editor'), video = $('#avatarVideo'), cameraPane = $('.camera-preview');
  const update = () => {
    $('.avatar-preview').innerHTML = avatar.type === 'photo' ? avatarMarkup(avatar) : '';
    editor.querySelectorAll('[data-avatar]').forEach(button => {
      const selected = avatar.type === 'preset' && Number(button.dataset.avatar) === avatar.value;
      button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', selected);
    });
    onChange(avatar);
  };
  const endCamera = () => { stopAvatarCamera(); video.srcObject = null; cameraPane.hidden = true; };
  editor.querySelectorAll('[data-avatar]').forEach(button => button.addEventListener('click', () => {
    endCamera(); avatar = {type:'preset',value:Number(button.dataset.avatar)}; update();
  }));
  const loadFile = async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const loaded = await readAvatarFile(file);
      if (!editor.isConnected) return;
      endCamera(); avatar = loaded; update(); $('.camera-status').textContent = '';
    } catch (_) { if (editor.isConnected) $('.camera-status').textContent = t('Fotografiju nije moguće učitati.'); }
  };
  $('#avatarFile').addEventListener('change', loadFile);
  $('#cameraFile').addEventListener('change', loadFile);
  $('#openCamera').addEventListener('click', async () => {
    endCamera();
    const request = cameraRequest;
    const fallback = () => {
      $('.camera-status').textContent = t('Kamera nije dostupna. Odaberi fotografiju ili otvori kameru uređaja.');
      $('.camera-fallback').hidden = false;
    };
    if (!navigator.mediaDevices?.getUserMedia) { fallback(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
      if (request !== cameraRequest || !editor.isConnected || !$('#dialog').open) { stream.getTracks().forEach(track => track.stop()); return; }
      stopAvatarCamera(); cameraStream = stream; video.srcObject = stream; cameraPane.hidden = false;
      $('.camera-status').textContent = ''; $('.camera-fallback').hidden = true;
      video.play().catch(() => {});
    } catch (_) { if (request === cameraRequest && editor.isConnected) fallback(); }
  });
  $('#stopCamera').addEventListener('click', endCamera);
  $('#captureAvatar').addEventListener('click', () => {
    if (!video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement('canvas'), side = Math.min(video.videoWidth,video.videoHeight);
    canvas.width = canvas.height = 256;
    canvas.getContext('2d').drawImage(video,(video.videoWidth-side)/2,(video.videoHeight-side)/2,side,side,0,0,256,256);
    avatar = {type:'photo',data:canvas.toDataURL('image/jpeg',.82)};
    endCamera(); update();
  });
  update();
}
