const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const { spawn } = require('child_process');
const fs=require('fs');
(async()=>{
  const tl=JSON.parse(fs.readFileSync('timeline.json'));
  const mode=process.argv[2]||'frames';
  const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:1080,height:1920}});
  await page.goto('file://'+__dirname+'/anim.html');
  await page.evaluate(t=>window.setTimeline(t),tl);
  await page.evaluate(()=>document.fonts.ready);
  const cv=await page.$('canvas');
  if(mode==='frames'){
    const ts=process.argv.slice(3).map(Number);
    for(const t of ts){await page.evaluate(t=>window.render(t),t);await cv.screenshot({path:`g_${t}.jpg`,type:'jpeg',quality:85});}
  } else {
    const fps=30, n=Math.ceil(tl.total*fps);
    const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','video_tmp.mp4'],{stdio:['pipe','inherit','inherit']});
    for(let i=0;i<n;i++){
      const b64=await page.evaluate(t=>{window.render(t);return document.getElementById('c').toDataURL('image/jpeg',0.92).split(',')[1];},i/fps);
      if(!ff.stdin.write(Buffer.from(b64,'base64'))) await new Promise(r=>ff.stdin.once('drain',r));
      if(i%300===0) console.log('frame',i,'/',n);
    }
    ff.stdin.end(); await new Promise(r=>ff.on('close',r));
  }
  await browser.close();
})();
