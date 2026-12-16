import * as admin from "firebase-admin";
import {onCall,HttpsError} from "firebase-functions/v2/https";
const types=["crop","livestock","inventory","asset","task","buyer_contract","inspection_request","climate_observation","loan_application","evidence_reference","budget"];
function key(v:unknown):string {if(typeof v!=="string"||!/^[A-Za-z0-9_-]{1,128}$/.test(v))throw new HttpsError("invalid-argument","Invalid identifier");return v;}
export const saveFarmOperation=onCall(async req=>{
 if(!req.auth)throw new HttpsError("unauthenticated","Sign in required");
 const uid=req.auth.uid,farmId=key(req.data?.farmId),recordId=key(req.data?.recordId),type=req.data?.type,title=req.data?.title,notes=req.data?.notes,quantity=req.data?.quantity,unit=req.data?.unit;
 if(!types.includes(type)||typeof title!=="string"||!title.trim()||title.length>150||typeof notes!=="string"||notes.length>2000||typeof quantity!=="number"||!Number.isFinite(quantity)||quantity<0||quantity>1e9||typeof unit!=="string"||unit.length>30)throw new HttpsError("invalid-argument","Invalid operation");
 const db=admin.firestore(),farm=db.collection("farms").doc(farmId),ref=db.collection("farmOperations").doc(farmId).collection("records").doc(recordId);
 await db.runTransaction(async tx=>{const [f,r]=await Promise.all([tx.get(farm),tx.get(ref)]);if(f.data()?.ownerId!==uid)throw new HttpsError("permission-denied","Farm ownership required");if(r.exists)throw new HttpsError("already-exists","Record already exists");tx.create(ref,{ownerId:uid,type,title,notes,quantity,unit,createdAt:admin.firestore.FieldValue.serverTimestamp(),evidence:"self_reported",status:type==="loan_application"?"draft":"recorded"});});return {recordId};
});
export const listFarmOperations=onCall(async req=>{
 if(!req.auth)throw new HttpsError("unauthenticated","Sign in required");
 const uid=req.auth.uid,farmId=key(req.data?.farmId),db=admin.firestore(),farm=db.collection("farms").doc(farmId);
 return db.runTransaction(async tx=>{const f=await tx.get(farm);if(f.data()?.ownerId!==uid)throw new HttpsError("permission-denied","Farm ownership required");const records=await tx.get(db.collection("farmOperations").doc(farmId).collection("records").orderBy("createdAt","desc").limit(100));return {records:records.docs.filter(d=>d.data().ownerId===uid).map(d=>({id:d.id,...d.data(),createdAt:d.data().createdAt?.toDate().toISOString()}))};});
});
