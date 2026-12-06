// Run in the app folder (Node 18+):  node fetch-images.mjs
// Safe to run again and again: skips photos already in ./img, waits and retries when Wikipedia says "too many requests".
import fs from 'node:fs';
const Q={1:'Kamakshi Amman Temple Kanchipuram',2:'Sripuram Golden Temple Vellore',3:'Arunachaleswarar Temple',4:'Thillai Nataraja Temple Chidambaram',5:'Brihadisvara Temple Thanjavur',6:'Ranganathaswamy Temple Srirangam',7:'Palani Murugan Temple',8:'Meenakshi Temple Madurai',9:'Ramanathaswamy Temple Rameswaram',10:'Tiruchendur Murugan Temple',11:'Kanyakumari Amman Temple',12:'Padmanabhaswamy Temple',13:'Attukal Temple',14:'Kulathupuzha Sastha Temple',15:'Aryankavu Dharma Sastha Temple',16:'Achankovil Sastha Temple',17:'Valiyakoikkal Temple Pandalam',18:'Erumeli Vavar Mosque',19:'Nilakkal Sabarimala',20:'Sabarimala Temple',21:'Tiruttani Murugan Temple',22:'Shore Temple Mahabalipuram',23:'Samayapuram Mariamman Temple',24:'Adi Kumbeswarar Temple Kumbakonam',25:'Thiruparankundram Subramaniya Swamy Temple',26:'Suchindram Thanumalayan Temple',27:'Guruvayur Temple',28:'Vadakkunnathan Temple',29:'Chottanikkara Temple',30:'Vaikom Mahadeva Temple',31:'Ettumanoor Mahadeva Temple',32:'Ambalappuzha Sri Krishna Temple'};
const H={'User-Agent':'SabarimalaYatraGuide/1.0 (personal pilgrim app; contact: your-email@example.com)'};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(url,asJson){
  for(let n=1;n<=6;n++){
    const r=await fetch(url,{headers:H});
    const ok=r.ok&&(!asJson||(r.headers.get('content-type')||'').includes('json'));
    if(ok)return asJson?r.json():Buffer.from(await r.arrayBuffer());
    const wait=n*20;
    console.log(`   rate-limited or error (HTTP ${r.status}) - waiting ${wait}s then retrying (${n}/6)...`);
    await sleep(wait*1000);
  }
  throw new Error('gave up after 6 tries');
}
fs.mkdirSync('img',{recursive:true});
for(const [id,q] of Object.entries(Q)){
  if(fs.existsSync(`img/${id}.jpg`)&&fs.statSync(`img/${id}.jpg`).size>2000){console.log(id,'already have it, skipping');continue}
  try{
    const u=`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=640&format=json`;
    const j=await get(u,true);
    const p=Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index).find(p=>p.thumbnail);
    if(!p){console.log(id,'NO IMAGE FOUND for',q);continue}
    await sleep(1500);
    const buf=await get(p.thumbnail.source,false);
    fs.writeFileSync(`img/${id}.jpg`,buf);
    console.log(id,'OK ->',p.title);
  }catch(e){console.log(id,'ERROR',e.message)}
  await sleep(4000);
}
console.log('Done. Run it again if any line says ERROR. Check each title matches the right temple; replace wrong ones with your own photo as img/<id>.jpg.');
