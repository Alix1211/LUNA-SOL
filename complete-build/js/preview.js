const devPanel=document.createElement('div');
devPanel.innerHTML="  <style>\n  .chapter-preview{position:absolute;z-index:21;bottom:31px;left:50%;transform:translateX(-50%);display:none;align-items:center;gap:12px}\n  html[data-dev-preview] body:has(#title.on) .chapter-preview{display:flex}\n  .chapter-preview select{width:260px;color:#f5e3b9;background:#2e253b;border:1px solid #957b92;border-radius:8px;padding:10px 14px;font:inherit}\n  </style>\n  <div class=\"chapter-preview\"><select id=\"previewEpisode\" aria-label=\"\uccb4\ud5d8\ud560 \ud68c\ucc28\"></select>\n  <button class=\"btn sm ghost\" type=\"button\" id=\"previewStart\" title=\"\uc9c4\ud589 \uc0c1\ud669\uc744 \uc800\uc7a5\ud558\uc9c0 \uc54a\ub294 \uccb4\ud5d8\uc785\ub2c8\ub2e4\">\ud68c\ucc28 \uccb4\ud5d8</button></div>\n";
document.body.append(...devPanel.childNodes);

const chapterPreview=document.querySelector('#previewEpisode');
for(const episode of STORY.slice(GUIDE_COUNT)){
 chapterPreview.add(new Option(episode.ep+'화 · '+episode.title,String(episode.ep)));
}
document.querySelector('#previewStart').onclick=async()=>{
 if(!window.__g||UI.cur!=='title')return;
 const e=Number(chapterPreview.value)-1,done={};
 for(const prior of STORY.slice(0,e)){
  for(const scene of prior.scenes){
   if(scene.mission)done[scene.mission.id]=true;
  }
 }
 if(e>=10)done.gardenAwakened=true;
 await startGame(true,{pos:{e,s:0,ph:'pre',li:0},done,
  size:6,pool:POOL3,ui:{small:true},care:true,hub:true,hatched:true,snd:false});
 resumeStory();
};
