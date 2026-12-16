import * as admin from "firebase-admin";
import {onCall,HttpsError} from "firebase-functions/v2/https";
const pairs: Record<string,[string,string]> = {sale:["Cash","Sales"],credit:["Receivables","Sales"],expense:["Operating expenses","Cash"],receipt:["Cash","Receivables"],capital:["Cash","Owner equity"],loan:["Cash","Loan payable"],principal:["Loan payable","Cash"],interest:["Interest expense","Cash"]};
function id(v:unknown):string {if(typeof v!=="string"||!/^[A-Za-z0-9_-]{1,128}$/.test(v))throw new HttpsError("invalid-argument","Invalid identifier");return v;}
function uid(req:{auth?:{uid:string}}):string {if(!req.auth)throw new HttpsError("unauthenticated","Sign in required");return req.auth.uid;}
export const postFarmFinance = onCall(async req=>{
 const user=uid(req),farmId=id(req.data?.farmId),entryId=id(req.data?.entryId),kind=String(req.data?.kind),cents=req.data?.cents,memo=req.data?.memo;
 if(!Object.prototype.hasOwnProperty.call(pairs,kind)||!Number.isSafeInteger(cents)||cents<=0||cents>10000000000||typeof memo!=="string"||!memo.trim()||memo.length>250)throw new HttpsError("invalid-argument","Invalid transaction");
 const db=admin.firestore(),farm=db.collection("farms").doc(farmId),root=db.collection("farmFinance").doc(farmId),entry=root.collection("journal").doc(entryId);
 return db.runTransaction(async tx=>{
 const [f,s,e]=await Promise.all([tx.get(farm),tx.get(root),tx.get(entry)]);
 if(f.data()?.ownerId!==user)throw new HttpsError("permission-denied","Farm ownership required");
 if(s.exists&&s.data()?.ownerId!==user)throw new HttpsError("permission-denied","Ledger ownership mismatch");
 if(e.exists){const old=e.data();if(old?.kind!==kind||old?.cents!==cents||old?.memo!==memo)throw new HttpsError("already-exists","Entry identifier already used");return {entryId,duplicate:true};}
 const balances:Record<string,number>={...(s.data()?.balances||{})},[debit,credit]=pairs[kind];
 if((kind==="receipt"&&cents>(balances.Receivables||0))||(kind==="principal"&&cents>-(balances["Loan payable"]||0))||(["expense","principal","interest"].includes(kind)&&cents>(balances.Cash||0)))throw new HttpsError("failed-precondition","Insufficient account balance");
 balances[debit]=(balances[debit]||0)+cents;balances[credit]=(balances[credit]||0)-cents;
 if(!Object.values(balances).every(Number.isSafeInteger)||Object.values(balances).reduce((a,b)=>a+b,0)!==0)throw new HttpsError("failed-precondition","Unbalanced ledger");
 const sequence=(s.data()?.sequence||0)+1,postedAt=admin.firestore.FieldValue.serverTimestamp();
 tx.set(root,{ownerId:user,currency:"XCD",balances,sequence,updatedAt:postedAt});
 tx.create(entry,{kind,cents,memo,debit,credit,sequence,postedAt,postedBy:user,evidence:"self_reported"});
 return {entryId,sequence};
 });
});
export const setFarmLenderConsent=onCall(async req=>{
 const user=uid(req),farmId=id(req.data?.farmId),lenderId=id(req.data?.lenderId),grant=req.data?.grant;
 if(typeof grant!=="boolean")throw new HttpsError("invalid-argument","Consent flag required");
 const db=admin.firestore(),farm=db.collection("farms").doc(farmId),lender=db.collection("verifiedLenders").doc(lenderId),root=db.collection("farmFinance").doc(farmId),consent=root.collection("consents").doc(lenderId);
 await db.runTransaction(async tx=>{
 const [f,l,s]=await Promise.all([tx.get(farm),tx.get(lender),tx.get(root)]);
 if(f.data()?.ownerId!==user||s.data()?.ownerId!==user)throw new HttpsError("permission-denied","Farm ownership required");
 if(grant&&l.data()?.active!==true)throw new HttpsError("failed-precondition","Lender not verified");
 tx.set(consent,{active:grant,ownerId:user,lenderId,updatedAt:admin.firestore.FieldValue.serverTimestamp()});
 tx.create(root.collection("consentAudit").doc(),{active:grant,ownerId:user,lenderId,updatedAt:admin.firestore.FieldValue.serverTimestamp()});
 });return {active:grant};
});
export const readFarmFinance=onCall(async req=>{
 const user=uid(req),farmId=id(req.data?.farmId),db=admin.firestore(),root=db.collection("farmFinance").doc(farmId);
 return db.runTransaction(async tx=>{
 const [s,f,l,c]=await Promise.all([tx.get(root),tx.get(db.collection("farms").doc(farmId)),tx.get(db.collection("verifiedLenders").doc(user)),tx.get(root.collection("consents").doc(user))]);
 if(!s.exists||s.data()?.ownerId!==f.data()?.ownerId)throw new HttpsError("not-found","Ledger unavailable");
 if(f.data()?.ownerId!==user&&!(l.data()?.active===true&&c.data()?.active===true&&c.data()?.ownerId===f.data()?.ownerId))throw new HttpsError("permission-denied","Active consent required");
 return {currency:"XCD",balances:s.data()?.balances,sequence:s.data()?.sequence,evidence:"self_reported; not audited"};
 });
});
