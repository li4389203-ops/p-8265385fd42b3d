(async()=>{
 const text=document.querySelector('p');
 if(!location.hash)return;
 text.textContent='正在打开…';
 try{
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(location.hash.slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 const response=await fetch('./b',{cache:'no-cache'});
 if(!response.ok)throw Error();
 const data=new Uint8Array(await response.arrayBuffer());
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.slice(12));
 const page=JSON.parse(new TextDecoder().decode(plain));
 const style=document.createElement('style');style.textContent=page.css;document.head.append(style);
 document.body.innerHTML=page.body;window.STUDY_DATA=page.data;
 const js=document.createElement('script');js.src=URL.createObjectURL(new Blob([page.js],{type:'text/javascript'}));
 js.onload=()=>URL.revokeObjectURL(js.src);document.body.append(js);
 }catch{text.textContent='无法打开，请检查网络和完整链接后刷新。'}
})();
