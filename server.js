const express=require('express'), http=require('http');
const {Server}=require('socket.io');
const app=express(), server=http.createServer(app), io=new Server(server);
app.use(express.static('public'));
io.on('connection',s=>{
 s.on('join-room',({room,role})=>{
  if(!room || !/^[a-zA-Z0-9_-]{4,32}$/.test(room)) return;
  s.join(room); s.to(room).emit('peer-ready',{role});
  s.on('signal',data=>s.to(room).emit('signal',data));
 });
});
server.listen(process.env.PORT||3000,()=>console.log('SafeCam ready'));
