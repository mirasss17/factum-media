import sys,base64,json,os,urllib.request
K=open(os.path.expanduser('~/.secrets/gemini_key_chat')).read().strip()
for f in sys.argv[1:]:
    b=base64.b64encode(open(f,'rb').read()).decode()
    body={"contents":[{"parts":[{"inlineData":{"mimeType":"audio/wav","data":b}},{"text":"Transcribe verbatim in the spoken language. Text only."}]}]}
    for m in ['gemini-3.5-transcribe','gemini-3.5-flash-lite']:
        try:
            r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","x-goog-api-key":K})
            j=json.load(urllib.request.urlopen(r,timeout=60));print(os.path.basename(f),'|',j['candidates'][0]['content']['parts'][0]['text'].strip().replace('\n',' '));break
        except Exception as e: print(f,m,'ERR',str(e)[:80])
