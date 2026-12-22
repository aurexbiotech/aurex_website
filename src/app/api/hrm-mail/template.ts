import {randomUUID} from 'node:crypto'

export function signInEmail(code:string){
  if(!/^\d{6}$/.test(code)) throw Error('Invalid code')
  const id=randomUUID()
  const ref=id.slice(0,8).toUpperCase()
  const issued=Date.now()
  const stamp=new Date(issued).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',second:'2-digit'})
  const subject='Aurex HRM: Your sign-in code · '+ref
  return {
    subject,
    messageId:'<'+id+'@aurexbiotech.in>',
    headers:{'X-Entity-Ref-ID':id},
    text:'Your Aurex HRM sign-in code is '+code+'. It expires in 5 minutes. Use only the newest code at https://hrm.aurexbiotech.in/. Never share this code. If you did not request it, contact your administrator. Request '+ref+' · '+stamp+' IST.',
    html:`<!doctype html><html lang="en"><body style="margin:0;background:#fff;font-family:Arial,sans-serif;color:#092d54">
    <div style="display:none;max-height:0;overflow:hidden">Use the newest code within five minutes. Request ${ref}.</div>
    <div style="max-width:540px;margin:0 auto;padding:30px 18px">
    <div style="font-size:15px;font-weight:bold;letter-spacing:2px">AUREX <span style="color:#42648c">HRM</span></div>
    <h1 style="font-size:28px;line-height:1.25;margin:22px 0">Your sign-in code</h1>
    <div style="background:#eff4fa;border-radius:20px;padding:25px 18px">
    <div style="font-size:17px;font-weight:bold">Code requested</div>
    <div dir="ltr" style="white-space:nowrap;font-size:0;margin:20px 0 24px">${code.split('').map(d=>'<span style="display:inline-block;background:white;color:#101f34;font:600 28px/52px Arial,sans-serif;width:13%;max-width:44px;margin-right:2%;border-radius:7px;text-align:center">'+d+'</span>').join('')}</div>
    <a href="https://aurexbiotech.in/api/otp-copy#${issued}-${code}" style="display:inline-block;background:#095b94;color:#fff;border-radius:35px;padding:15px 32px;font-size:17px;font-weight:bold;text-decoration:none">Copy code</a>
    <p style="margin:18px 0 0;color:#455d79;font-size:14px;line-height:1.6">Expires in 5 minutes. Only the newest code works.</p></div>
    <p style="font-size:14px;line-height:1.65;color:#425774">Return to your Aurex HRM sign-in tab and enter this code. Never share it or forward this email. If you didn’t request it, contact your administrator.</p>
    <p style="font-size:12px;color:#61748a">Request ${ref} · ${stamp} IST</p></div></body></html>`
  }
}
