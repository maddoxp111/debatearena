import { chromium } from 'playwright';
import { spawn, execFileSync } from 'node:child_process';
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';

const W=1600,H=900;
await mkdir('viddownload',{recursive:true});
await rm('.capture',{recursive:true,force:true});
await mkdir('.capture',{recursive:true});
const server=spawn('python3',['-m','http.server','4173','--bind','127.0.0.1'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let browser,context;
try {
  for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:4173/')).ok)break}catch{}await sleep(100)}
  browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  context=await browser.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,recordVideo:{dir:'.capture',size:{width:W,height:H}},reducedMotion:'no-preference'});
  const page=await context.newPage();
  const video=page.video();
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'load'});
  await page.evaluate(()=>{
    document.documentElement.style.zoom='0.84';
    const pointer=document.createElement('div');
    pointer.id='capturePointer';
    pointer.style.cssText='position:fixed;left:0;top:0;width:22px;height:22px;border:2px solid white;border-radius:50%;background:#ffffff35;box-shadow:0 0 0 3px #0007;z-index:2147483647;pointer-events:none;transform:translate(-50%,-50%);opacity:0';
    document.body.append(pointer);
    document.addEventListener('mousemove',e=>{pointer.style.opacity='1';pointer.style.left=e.clientX+'px';pointer.style.top=e.clientY+'px'});
    document.addEventListener('mousedown',()=>{pointer.style.background='#47e99a';pointer.style.width='28px';pointer.style.height='28px'});
    document.addEventListener('mouseup',()=>{pointer.style.background='#ffffff35';pointer.style.width='22px';pointer.style.height='22px'});
  });
  const start=Date.now();
  async function until(sec){await sleep(Math.max(0,start+sec*1000-Date.now()))}
  async function click(sel){const e=page.locator(sel).first();await e.scrollIntoViewIfNeeded();const box=await e.boundingBox();if(!box)throw Error('Missing '+sel);await page.mouse.move(box.x+box.width/2,box.y+box.height/2,{steps:15});await page.mouse.click(box.x+box.width/2,box.y+box.height/2)}
  async function scroll(selector,position='start'){await page.locator(selector).first().evaluate((e,p)=>e.scrollIntoView({behavior:'smooth',block:p}),position)}
  await until(2);await click('#play');
  await until(11);await click('#expand');
  await until(22);await scroll('#filmPage .film-info','center');
  await until(25);await click('#filmBack');
  await until(26);await click('#skip');
  await until(28);await click('#skip');
  await until(30);await click('#expand');
  await until(40);await scroll('#filmPage .film-info','center');
  await until(43);await click('#filmBack');
  await until(44);await page.locator('#argTitle').click();await scroll('#argTitle','start');
  await until(47);await scroll('#sources','start');
  await until(50);await page.evaluate(()=>window.scrollTo({top:0,behavior:'smooth'}));
  await until(51);await page.evaluate(()=>{go(false);while(!finished)fastForward()});
  await page.locator('#arenaPage header').scrollIntoViewIfNeeded();
  await until(63);
  await context.close();context=null;
  const recorded=await video.path();
  execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-ss','1','-i',recorded,'-vf','scale=1920:1080:flags=lanczos,fps=30,tpad=stop_mode=clone:stop_duration=2','-t','60','-an','-c:v','libx264','-preset','fast','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart','viddownload/debate-arena.mp4'],{stdio:'inherit'});
  const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json','viddownload/debate-arena.mp4'],{encoding:'utf8'}));
  if(Math.abs(Number(info.format.duration)-60)>.1||info.streams.some(s=>s.codec_type==='audio')||info.streams[0].width!==1920||info.streams[0].height!==1080)throw Error('Export verification failed');
  console.log('Verified silent 60.0-second 1920x1080 H.264 MP4.');
} finally {if(context)await context.close();if(browser)await browser.close();server.kill()}
