const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const { spawn } = require('child_process');
(async()=>{
  const [url,mode,...rest]=process.argv.slice(2);
  const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  page.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});
  page.on('pageerror',e=>console.log('PAGEERR',e.message));
  await page.goto(url);await page.waitForFunction(()=>window.ready===true,null,{timeout:60000});
  if(mode==='frames'){for(const t of rest.map(Number)){await page.evaluate(t=>window.renderAt(t),t);await page.screenshot({path:`f_${t}.jpg`,type:'jpeg',quality:90});}}
  else{const fps=30,dur=await page.evaluate(()=>window.DUR),n=Math.round(dur*fps);
    const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','video_tmp.mp4'],{stdio:['pipe','inherit','inherit']});
    for(let i=0;i<n;i++){await page.evaluate(t=>window.renderAt(t),i/fps);const b=await page.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r));if(i%60===0)console.log('frame',i,'/',n);}
    ff.stdin.end();await new Promise(r=>ff.on('close',r));}
  await browser.close();
})();
