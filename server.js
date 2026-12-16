// Mindi multiplayer server: node server.js  ->  http://localhost:3000
const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000;
const server=http.createServer((req,res)=>{
  fs.readFile(path.join(__dirname,'index.html'),(e,d)=>{res.writeHead(e?500:200,{'Content-Type':'text/html; charset=utf-8'});res.end(e?'index.html missing':d)});
});
const wss=new WebSocketServer({server});
const rooms={}; // code -> {host, state, players: Map(id -> {name, ws})}
const send=(ws,m)=>ws.readyState===1&&ws.send(JSON.stringify(m));
function bc(code){
  const r=rooms[code];if(!r)return;
  const m={t:'room',host:r.host,state:r.state,players:[...r.players].map(([id,p])=>({id,name:p.name}))};
  r.players.forEach(p=>send(p.ws,m));
}
wss.on('connection',ws=>{
  let code=null,id=null;
  ws.on('message',raw=>{
    let m;try{m=JSON.parse(raw)}catch{return}
    if(m.t==='create'){code=m.code;id=m.id;rooms[code]={host:id,state:'',players:new Map([[id,{name:m.name,ws}]])};bc(code)}
    else if(m.t==='join'){
      const r=rooms[m.code];if(!r)return send(ws,{t:'err',msg:'Room not found.'});
      code=m.code;id=m.id;r.players.set(id,{name:m.name,ws});bc(code);
    }else if(m.t==='state'&&rooms[code]){rooms[code].state=m.state;bc(code)}
  });
  ws.on('close',()=>{
    const r=rooms[code];if(!r)return;
    r.players.delete(id);
    if(!r.players.size)delete rooms[code];else bc(code);
  });
});
server.listen(PORT,'0.0.0.0',()=>console.log('Mindi running on port '+PORT));
