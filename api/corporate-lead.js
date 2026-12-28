// Vercel Node serverless function. Requires SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY,
// RESEND_API_KEY, CORPORATE_NOTIFY_EMAIL and VERIFIED_FROM_EMAIL in Vercel settings.
// Review data protection, spam protection and rate limiting before production activation.
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const {SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY,RESEND_API_KEY,CORPORATE_NOTIFY_EMAIL,VERIFIED_FROM_EMAIL}=process.env;
 if(![SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY,RESEND_API_KEY,CORPORATE_NOTIFY_EMAIL,VERIFIED_FROM_EMAIL].every(Boolean))return res.status(503).json({error:'Enquiry service is not configured'});
 const b=req.body||{};const clean=(x,max)=>typeof x==='string'?x.trim().slice(0,max):'';
 if(clean(b.website,200))return res.status(400).json({error:'Invalid request'});
 const company=clean(b.company,120),email=clean(b.email,160),country=clean(b.country,100),phone=clean(b.phone,40),service=clean(b.service,80),timeline=clean(b.timeline,80),requirements=clean(b.requirements,2500);
 const services=['Corporate Support','Corporate Professional','Corporate Enterprise','International Market Entry','Other Corporate Services'];
 if(!company||!country||!requirements||!services.includes(service)||!b.consent||!/^\S+@\S+\.\S+$/.test(email)||JSON.stringify(req.body).length>7000)return res.status(400).json({error:'Please check all required fields'});
 const reference='SE-CORP-'+Date.now().toString(36).toUpperCase();
 try{const db=await fetch(SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/corporate_leads',{method:'POST',headers:{'apikey':SUPABASE_SERVICE_ROLE_KEY,'Authorization':'Bearer '+SUPABASE_SERVICE_ROLE_KEY,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify({reference,company,email,country,phone,service,timeline,requirements,source:'corporate_website',status:'new',consent_at:new Date().toISOString()})});if(!db.ok){console.error('Lead storage failed',db.status);return res.status(502).json({error:'Unable to save enquiry'})}
 // Email failure does not erase a safely stored enquiry; flag it in server logs for recovery.
 const safe=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
 const msg=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:VERIFIED_FROM_EMAIL,to:[CORPORATE_NOTIFY_EMAIL],subject:'New corporate enquiry '+reference,html:'<h2>New Serve Ease Corporate Lead</h2><p>Reference: '+safe(reference)+'</p><p>Company: '+safe(company)+'</p><p>Email: '+safe(email)+'</p><p>Country: '+safe(country)+'</p><p>Phone: '+safe(phone)+'</p><p>Service: '+safe(service)+'</p><p>Timeline: '+safe(timeline)+'</p><p>Requirements: '+safe(requirements)+'</p>'})});if(!msg.ok)console.error('Notification failed',msg.status);
 return res.status(201).json({reference,received:true});
 }catch(e){console.error('Lead endpoint error');return res.status(500).json({error:'Service temporarily unavailable'})}
};