export default{
async fetch(x,env){

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json"
};

let body = null;
if (x.method == "POST") {
body = await x.json();
}


//查预检还是post
if (x.method == "OPTIONS") {
return new Response(null,{
status : 204,
headers : cors
})
};

if (x.method == "GET") {
//看是不是66ccff  
let uro = new URL(x.url);
let ccff = uro.searchParams.get("xxop");

if (ccff == "66ccff") {
return new Response(JSON.stringify({
msga : "服务器已成功连接",
msgb : "200",
cioker : "66ccff"
}),{
status : 200,
headers : cors
})  
}  
  
let sui = Math.floor(Math.random()*5)+1;
let obl = {
1 : "https://www.yuanshen.com/#/",
2 : "https://space.bilibili.com/36081646?spm_id_from=333.337.0.0",
3 : "https://endfield.hypergryph.com/wllp/USyzqXF3ZiTWNXwc?sub_channel=840&hg_media=custom_bingbrand&hg_link_code=Tgy4L2hw",
4 : "https://school.luo712.us.ci/",
5 : "https://space.bilibili.com/3493277644884043"
};
sui = obl[sui];

return new Response(null,{
status : 302,

headers:{
"Location" : sui,
...cors
}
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
try {
await env.DB.prepare(
"INSERT INTO jilu (xingming, bangji, xingbie, call, dizhi, mon, day) VALUES (?, ?, ?, ?, ?, ?, ?)"
).bind(
body.xingming,
body.bangji,
body.xingbie,
body.call,
body.to, 
body.mon,
body.day
).run();
return new Response(JSON.stringify({
msg : "表单已提交成功",
msgb : "HTTP状态码:200"
}),{
status : 200,
headers : cors
})
} catch (error) {
return new Response(JSON.stringify({
msg : "服务器已收到表单但因为未知原因未完成写入",
msga : "请联系作者解决:luolog712@luo712.top",
error : error.message
}),{
status : 500,
headers : cors
})}
}






}
}