# tts.py voice "acting notes" out.wav "text" — one Gemini TTS call, 24kHz wav. Notes go in a DIRECTOR'S NOTES block (never spoken). Always ASR-check output.
import sys,json,base64,os,time,urllib.request,wave
v,style,out,text=sys.argv[1:5];K=os.environ.get('GEMINI_API_KEY') or open(os.path.expanduser('~/.secrets/gemini_key_chat')).read().strip()
prompt=("Generate speech. Speak ONLY the words under TRANSCRIPT, in Russian or Kazakh exactly as written. Never read the notes aloud.\n"
 "### DIRECTOR'S NOTES\nYou are a lively, charismatic Russian-speaking narrator of viral short videos: natural, human, emotional, correct word stress, varied pitch, no robotic monotone. "+style+"\n"
 "#### TRANSCRIPT\n"+text) if style else text
body={"contents":[{"parts":[{"text":prompt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":v}}}}}
for a in range(int(os.environ.get("TRIES","6"))):
    try:
        r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/"+os.environ.get("TTSM","gemini-3.8-flash-tts")+":generateContent",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","x-goog-api-key":K})
        j=json.load(urllib.request.urlopen(r,timeout=180));p=[x for x in j["candidates"][0]["content"]["parts"] if "inlineData" in x][0]
        pcm=base64.b64decode(p["inlineData"]["data"]);w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(pcm);w.close();print(out,len(pcm)/48000);break
    except Exception as e: print('retry',a,str(e)[:120]);time.sleep(10*(a+1))
