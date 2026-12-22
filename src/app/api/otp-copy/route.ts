import {randomBytes} from 'node:crypto'
export const dynamic='force-dynamic'

export function GET(){
 const nonce=randomBytes(18).toString('base64')
 return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aurex HRM · Copy code</title>
 <style nonce="${nonce}">body{font:16px/1.6 system-ui;color:#092d54;background:#eff4fa;margin:0;padding:8vh 16px}main{background:white;padding:30px;border-radius:20px;max-width:390px;margin:auto}input{display:block;width:100%;box-sizing:border-box;font:600 30px monospace;letter-spacing:6px;color:inherit;border:0;background:#eff4fa;padding:16px;border-radius:8px;margin:16px 0}button{background:#095b94;border:0;border-radius:40px;padding:15px 30px;color:white;font:bold 17px system-ui;cursor:pointer}</style></head>
 <body><main><b>AUREX HRM</b><h1>Sign-in code</h1><section hidden><input readonly aria-label="Sign-in code"><button>Copy code</button></section><p role="status">Open the link in your latest verification email.</p></main>
 <script nonce="${nonce}">
 const match=/^#([0-9]{13})-([0-9]{6})$/.exec(location.hash)
 history.replaceState(null,'',location.pathname)
 const field=document.querySelector('input'),panel=document.querySelector('section'),info=document.querySelector('p'),button=document.querySelector('button')
 function expire(){field.value='';panel.hidden=true;info.textContent='This code has expired. Request another code in your HRM sign-in tab.'}
 if(match){
 const remaining=Number(match[1])+300000-Date.now()
 if(remaining<=0)expire()
 else{
 field.value=match[2];panel.hidden=false;info.textContent='Copy the code, then return to your HRM sign-in tab.'
 field.onclick=()=>field.select()
 setTimeout(expire,Math.min(remaining,300000))
 button.onclick=async()=>{
 if(Date.now()>=Number(match[1])+300000)return expire()
 try{await navigator.clipboard.writeText(field.value);button.textContent='Copied';info.textContent='Return to HRM and paste the code.'}
 catch{field.focus();field.select();info.textContent='Choose Copy on your device or press Ctrl+C or Command+C.'}
 }
 }}
 </script></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; base-uri 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'"}})
}
