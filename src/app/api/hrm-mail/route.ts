import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

// Only HRM can mint a one-use delivery ticket. Never accept a recipient from the caller.
export async function POST(request: Request) {
  try {
    if (Number(request.headers.get('content-length') || 0)>1024) return new Response(null,{status:413})
    const {ticket,code}=await request.json()
    if(typeof ticket!=='string'||typeof code!=='string'||!/^[\w-]{43}$/.test(ticket)||!/^\d{6}$/.test(code))
      return new Response(null,{status:400})
    const result=await fetch('https://hrm.aurexbiotech.in/api/otp/delivery',{
      method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000),
      headers:{'Content-Type':'application/json','X-HRM':'1'},body:JSON.stringify({ticket,code})
    })
    if(!result.ok)return new Response(null,{status:403})
    const {email}=await result.json()
    if(typeof email!=='string'||!/^[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+$/.test(email))return new Response(null,{status:400})
    const port=Number(process.env.SMTP_PORT||587)
    const transport=nodemailer.createTransport({
      host:process.env.SMTP_HOST||'smtp.gmail.com',port,secure:port===465,requireTLS:true,
      connectionTimeout:10000,greetingTimeout:10000,socketTimeout:12000,
      auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}
    })
    const info=await transport.sendMail({
      from:process.env.EMAIL_FROM||'Aurex HRM <'+process.env.SMTP_USER+'>',
      to:email,subject:'Aurex HRM sign-in code',
      text:'Your Aurex HRM verification code is '+code+'. It expires in 5 minutes. Enter it only at https://hrm.aurexbiotech.in/. Never share it. If you did not request this, contact your administrator.'
    })
    return new Response(null,{status:info.accepted.length?204:502})
  }catch{return new Response(null,{status:502})}
}
