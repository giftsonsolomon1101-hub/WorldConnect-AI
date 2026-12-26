const $ = (id) => document.getElementById(id);
let toastTimer;
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600);}
$('sourceText').addEventListener('input',()=>{$('charCount').textContent=$('sourceText').value.length+' / 500';});
$('swapLanguages').addEventListener('click',()=>{const a=$('sourceLang'),b=$('targetLang');const v=a.value;a.value=b.value;b.value=v;});
$('translateButton').addEventListener('click',async()=>{
 const text=$('sourceText').value.trim(),from=$('sourceLang').value,to=$('targetLang').value,button=$('translateButton'),out=$('translationResult');
 if(!text){toast('Enter a message to translate first.');return;}
 if(from===to){out.textContent=text;return;}
 button.disabled=true;button.textContent='Translating…';out.textContent='Connecting to translation service…';
 try{
  const url='https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+encodeURIComponent(from+'|'+to);
  const response=await fetch(url);if(!response.ok)throw new Error('Service unavailable');
  const data=await response.json();
  if(data.responseStatus!==200||!data.responseData?.translatedText)throw new Error('No translation returned');
  out.textContent=data.responseData.translatedText;
 }catch(error){out.textContent='Sorry, translation is unavailable right now. Check your internet connection or try again later.';toast('Could not reach the translation service.');}
 finally{button.disabled=false;button.innerHTML='Translate message <span>→</span>';}
});
function say(text,lang){if(!('speechSynthesis'in window)){toast('Speech output is not supported in this browser.');return;}if(!text.trim())return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang||'en-IN';window.speechSynthesis.speak(u);}
$('speakTranslation').addEventListener('click',()=>say($('translationResult').textContent,$('targetLang').value));
$('speakButton').addEventListener('click',()=>say($('speakInput').value,$('speechLang').value));
$('recordButton').addEventListener('click',()=>{
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Recognition){toast('Speech recognition is not supported here. Try Chrome.');return;}
 const recognition=new Recognition();recognition.lang=$('speechLang').value;recognition.interimResults=false;recognition.maxAlternatives=1;
 $('recordButton').disabled=true;$('recordButton').textContent='Listening…';$('speechOutput').textContent='Listening. Speak now…';
 recognition.onresult=e=>{$('speechOutput').textContent=e.results[0][0].transcript;$('speakInput').value=e.results[0][0].transcript;};
 recognition.onerror=e=>{$('speechOutput').textContent='Speech recognition error: '+e.error+'. Please try again.';};
 recognition.onend=()=>{$('recordButton').disabled=false;$('recordButton').textContent='🎙 Start speaking';if($('speechOutput').textContent==='Listening. Speak now…')$('speechOutput').textContent='No speech detected. Tap the button and try again.';};
 try{recognition.start();}catch(e){$('recordButton').disabled=false;$('recordButton').textContent='🎙 Start speaking';toast('Could not start microphone.');}
});
function addChat(text,kind){const row=document.createElement('div');row.className='chat-message '+(kind==='user'?'user-message':'assistant-message');if(kind!=='user'){const avatar=document.createElement('span');avatar.className='avatar';avatar.textContent='✧';row.appendChild(avatar);}const p=document.createElement('p');p.textContent=text;row.appendChild(p);$('chatWindow').appendChild(row);$('chatWindow').scrollTop=$('chatWindow').scrollHeight;}
$('chatForm').addEventListener('submit',e=>{e.preventDefault();const input=$('chatInput'),message=input.value.trim();if(!message)return;addChat(message,'user');input.value='';setTimeout(()=>addChat('Thanks for sharing! I'm currently running in demo mode. In a future update, WorldConnect AI will connect to a real AI assistant. For now, try the translator and voice tools.','assistant'),450);});
$('imageInput').addEventListener('change',e=>{const file=e.target.files&&e.target.files[0];if(!file)return;if(!file.type.startsWith('image/')){toast('Please choose an image file.');return;}const preview=$('imagePreview');if(preview.dataset.objectUrl)URL.revokeObjectURL(preview.dataset.objectUrl);const url=URL.createObjectURL(file);preview.src=url;preview.dataset.objectUrl=url;preview.style.display='block';toast('Image preview ready. It stays on your device.');});
if('serviceWorker'in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
