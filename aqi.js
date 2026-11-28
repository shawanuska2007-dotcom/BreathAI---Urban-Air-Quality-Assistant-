// India NAQI core logic (pure functions, unit-tested in tests/aqi.test.js)
const BP={pm25:[0,30,60,90,120,250,380],pm10:[0,50,100,250,350,430,510],no2:[0,40,80,180,280,400,500],so2:[0,40,80,380,800,1600,2000],co:[0,1,2,10,17,34,50],o3:[0,50,100,168,208,748,900]};
const IDX=[0,50,100,200,300,400,500];
const CAT=[["Good","#22c55e"],["Satisfactory","#a3e635"],["Moderate","#facc15"],["Poor","#fb923c"],["Very Poor","#ef4444"],["Severe","#a21caf"]];
const sub=(k,v)=>{const b=BP[k];for(let i=1;i<7;i++)if(v<=b[i])return IDX[i-1]+(v-b[i-1])/(b[i]-b[i-1])*(IDX[i]-IDX[i-1]);return 500};
const aqiOf=p=>{const ks=Object.keys(p).filter(k=>p[k]!=null);if(!ks.some(k=>k=='pm25'||k=='pm10')||ks.length<3)return null;return Math.round(Math.max(...ks.map(k=>sub(k,p[k]))))};
const cat=a=>a==null?["N/A","#64748b"]:CAT[a<=50?0:a<=100?1:a<=200?2:a<=300?3:a<=400?4:5];
if(typeof module!=='undefined')module.exports={BP,IDX,CAT,sub,aqiOf,cat};
