import{m as c}from"./index-DyYsVnTc.js";const n=e=>c(e,"ZAR"),d=`Please reply with one of:
CONFIRM if you have everything as listed
CHANGES with each item you don't have, or whose price or quantity is different (you can send fewer items, not more)
REJECT and the reason, if you can't take this order`,i="Standard 4-door car";function u(e){return e.map(r=>`- ${r.quantity} x ${r.name} at ${n(r.unitCents)} each`).join(`
`)}function N(e,r,o,t=""){return`Beam2Door: new order ${e.orderNumber}

Hello ${e.merchantName}, a customer would like to order from ${e.shopName}:

${u(r)}${t?`

${t}.`:""}

Delivery to ${o}.
Vehicle: ${i}.

${d}`}function b(e){return`Beam2Door: reminder about order ${e.orderNumber}

Hello ${e.merchantName}, we are still waiting for ${e.shopName} to answer order ${e.orderNumber}. The customer is waiting.

${d}`}function w(e,r){const o=r.reduce((t,a)=>t+a.quantity*a.unitCents,0);return`Beam2Door: please prepare order ${e.orderNumber}

Hello ${e.merchantName}, the customer accepted the quotation and has paid. Please prepare:

${u(r)}

Total for the goods: ${n(o)}

Reply READY when the order is packed and ready for collection. When you reply that it's ready, please confirm the packed order fits in a ${i}. If you can't fulfil it, reply CANNOT and tell us why.`}function T(e,r,o){return`Beam2Door: driver on the way for order ${e.orderNumber}

Hello ${e.merchantName}, ${r} is on the way to ${e.shopName} to collect order ${e.orderNumber}, in a ${o}.`}function D(e,r){return`Beam2Door: order ${e.orderNumber} is cancelled

Hello ${e.merchantName}, order ${e.orderNumber} has been cancelled: ${r}

Please don't prepare or hand over this order.`}const h=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],l=["January","February","March","April","May","June","July","August","September","October","November","December"],y=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Johannesburg",weekday:"short",day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),$=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function p(e){const r=y.formatToParts(new Date(e)),o=m=>r.find(s=>s.type===m)?.value??"",t=h[$.indexOf(o("weekday"))];return`${String(Number(o("hour"))%24).padStart(2,"0")}:${o("minute")} on ${t} ${Number(o("day"))} ${l[Number(o("month"))-1]}`}function S(e){return`Beam2Door: your quotation for order ${e.orderNumber} is ready

Hello ${e.customerName||"there"}, ${e.shopName} has confirmed your order. The total is ${n(e.totalCents)}, including delivery.

Please approve and pay by ${p(e.expiresAt)}, or the quotation expires. See it here:
${e.orderLink}`}export{T as d,p as l,N as n,D as o,w as p,S as q,b as r};
