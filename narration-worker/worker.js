export default {async fetch(request,env){
const cors={"Access-Control-Allow-Origin":"https://safetyjason78-spirit.github.io","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization","Cache-Control":"no-store"};
const reply=(body,status=200)=>new Response(body,{status,headers:cors});
if(request.method==="OPTIONS")return reply(null,204);
if(request.method==="GET")return reply("Space With Jason Narration Studio Online");
if(request.method!=="POST")return reply("Method not allowed",405);
if(!env.OPENAI_API_KEY||!env.STUDIO_PASSWORD)return reply("Backend setup incomplete",503);
if(request.headers.get("Authorization")!=="Bearer "+env.STUDIO_PASSWORD)return reply("Unauthorized",401);
try{const d=await request.json(),input=String(d.text||"").trim();if(!input||input.length>4000)return reply("Enter 1 to 4000 characters",400);
const voice=["alloy","ash","ballad","coral","echo","fable","nova","onyx","sage","shimmer","verse","marin","cedar"].includes(d.voice)?d.voice:"onyx",format=d.format==="wav"?"wav":"mp3";
const r=await fetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{"Authorization":"Bearer "+env.OPENAI_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o-mini-tts",input,voice,response_format:format,speed:Math.max(.25,Math.min(4,Number(d.speed)||1)),instructions:String(d.instructions||"Speak naturally as an engaging science documentary narrator.").slice(0,1000)})});
if(!r.ok)return reply("OpenAI narration failed: "+r.status,r.status);
return new Response(r.body,{headers:{...cors,"Content-Type":format==="wav"?"audio/wav":"audio/mpeg"}});
}catch{return reply("Narration request failed",500)}
}};