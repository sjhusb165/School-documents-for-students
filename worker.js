export default{
async fetch(x,env){

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json"
};

//查预检还是post
if (x.method == "OPTIONS") {
return new Response(null,{
status : 204,
headers : cors
})
};

if (x.method == "GET") {
return new Response(JSON.stringify({
msga : "服务器已成功连接",
msgb : "200"
}),{
status : 200,
headers : cors
})
}


//去除除post外的
if (x.method !== "POST") {
return new Response(JSON.stringify({
msg : "你没事过来看这里干什么？快回去！"
}),{
status : 405,
headers : cors
})  
}

if (x.method == "POST") {




return new Response(JSON.stringify({
msg : "可以的"
}),{
status : 200,
headers : cors
})
}






}
}