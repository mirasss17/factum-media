# tts.py voice "style" out.wav "text" — one Gemini TTS call, 24kHz wav
import sys,json,base64,os,time,urllib.request,wave
v,style,out,text=sys.argv[1:5];K=os.environ.get('GEMINI_API_KEY') or open(os.path.expanduser('~/.secrets/gemini_key_chat')).read().strip()
body={"contents":[{"parts":[{"text":(style+" "+text).strip()}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":v}}}}}
for a in range(6):
    try:
        r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/"+os.environ.get("TTSM","gemini-3.8-flash-tts")+":generateContent",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","x-goog-api-key":K})
        j=json.load(urllib.request.urlopen(r,timeout=180));p=[x for x in j["candidates"][0]["content"]["parts"] if "inlineData" in x][0]
        pcm=base64.b64decode(p["inlineData"]["data"]);w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(pcm);w.close();print(out,len(pcm)/48000);break
    except Exception as e: print('retry',a,str(e)[:120]);time.sleep(10*(a+1))
