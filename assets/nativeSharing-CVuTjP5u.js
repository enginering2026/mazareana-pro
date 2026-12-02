const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-Bc-Uy4Ib.js","assets/index-DvWw-dL3.js","assets/vendor-ui-DkTbNmgc.js","assets/vendor-react-CuoH2oXb.js","assets/vendor-charts-BRHs_e24.js","assets/vendor-query-glB72DjL.js","assets/vendor-icons-WKIkc2u7.js","assets/index-C6fR4Wmg.css","assets/web-Cu_0eD70.js"])))=>i.map(i=>d[i]);
import{J as h,C as w,_ as f,E as $}from"./index-DvWw-dL3.js";const g=e=>{if(!e)return"";let s=e.replace(/[^\d+]/g,"");return s.startsWith("0")&&s.length>=10&&s.length<=11?s="20"+s.substring(1):s.startsWith("+")&&(s=s.substring(1)),s},R=(e,s="مزارعنا برو")=>{const n=a=>Math.round(a||0).toLocaleString("en-US");let t=`*فاتورة ${e.type==="شراء"?"مشتريات":"مبيعات"} رسمية* 🧾
`;return t+=`*${s}*
`,t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`🔢 *رقم الفاتورة:* #${e.number||"INV"}
`,t+=`👤 *الجهة / العميل:* ${e.clientName}
`,t+=`📅 *تاريخ الفاتورة:* ${e.date}
`,t+=`💳 *طريقة السداد:* ${e.paymentMethod==="cash"?"نقدي (كاش)":"آجل (على الحساب)"}
`,t+=`📌 *الحالة:* ${e.status==="مدفوعة"?"✅ مسددة بالكامل":"⏳ آجل غير مسدد"}
`,t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`📋 *تفاصيل البنود والأصناف:*
`,e.items&&e.items.length>0?e.items.forEach((a,i)=>{t+=`${i+1}. *${a.type}*
`,t+=`   الكمية: ${a.quantity.toLocaleString()} × السعر: ${n(a.unitPrice)} ج.م
`,t+=`   الإجمالي: *${n(a.total||a.quantity*a.unitPrice)} ج.م*
`}):t+=`بند مالي بقيمة: *${n(e.totalAmount)} ج.م*
`,t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`💰 *الإجمالي المستحق النهائي:* *${n(e.totalAmount)} ج.م*
`,t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`_شكراً لثقتكم الغالية بنا ونسعد بخدمتكم دائماً!_ 🌾
`,t+="*منظومة Mazareana Pro المالية*",t},_=(e,s="مزارعنا برو")=>{const n=o=>Math.round(o||0).toLocaleString("en-US");let t=`*تقرير الأداء المالي والأرباح* 📊
`;if(t+=`*${s}*
`,t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`📅 *الفترة:* من ${e.startDate} إلى ${e.endDate}
`,e.selectedClient&&(t+=`👤 *الجهة:* ${e.selectedClient.name} (${e.selectedClient.type})
`,e.clientTotals)){const o=e.selectedClient.type==="مورد",l=e.clientTotals.balance;t+=`💰 *إجمالي التعاملات:* ${n(e.clientTotals.sales)} ج.م
`,t+=`💵 *المسدد:* ${n(e.clientTotals.paid)} ج.م
`,t+=`⚖️ *${o?"المستحق له":"المستحق عليه"}:* *${n(Math.abs(l))} ج.م* ${l>0?"⚠️":"✅"}
`}t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`📈 *إجمالي الإيرادات:* *${n(e.totalRevenues)} ج.م* (${e.revenuesCount||0} حركة)
`,t+=`📉 *إجمالي المصروفات:* *${n(e.totalExpenses)} ج.م* (${e.expensesCount||0} حركة)
`,t+=`━━━━━━━━━━━━━━━━━━━━━
`,e.netProfit>=0?(t+=`🏆 *صافي الأرباح:* *+${n(e.netProfit)} ج.م* 🟢
`,e.profitMargin&&(t+=`📊 *هامش الربح:* *${e.profitMargin}%*
`)):t+=`⚠️ *صافي العجز:* *${n(e.netProfit)} ج.م* (خسارة) 🔴
`;const a=e.totalCashIn!==void 0?e.totalCashIn:e.totalCollectedPayments,i=e.totalCashOut!==void 0?e.totalCashOut:e.totalDisbursedPayments;if(a!==void 0&&i!==void 0){t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`💵 *حركة الخزينة والسيولة الفعلية:*
`,t+=`📥 المقبوضات النقدية: ${n(a)} ج.م
`,t+=`📤 المدفوعات النقدية: ${n(i)} ج.م
`;const o=e.netCashFlow!==void 0?e.netCashFlow:a-i;t+=`⚖️ صافي حركة السيولة: *${n(o)} ج.م*
`}return(e.creditRevenues&&e.creditRevenues>0||e.remainingExpenses&&e.remainingExpenses>0)&&(t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+=`⏳ *الأرصدة الآجلة للفترة:*
`,e.creditRevenues&&e.creditRevenues>0&&(t+=`🔹 مبيعات آجلة طرف العملاء: ${n(e.creditRevenues)} ج.م
`),e.remainingExpenses&&e.remainingExpenses>0&&(t+=`🔸 متبقي مستحق للموردين: ${n(e.remainingExpenses)} ج.م
`)),t+=`━━━━━━━━━━━━━━━━━━━━━
`,t+="_تم الاستخراج آلياً عبر منظومة Mazareana Pro_ 🏛️",t},P=(e,s)=>{try{const n=g(e),t=encodeURIComponent(s);let a="";n?a=`https://wa.me/${n}?text=${t}`:a=`https://wa.me/?text=${t}`;const i=window.AndroidBridge||window.AndroidSpeech;return i&&typeof i.openExternalBrowser=="function"?(i.openExternalBrowser(a),!0):(window.open(a,"_blank"),!0)}catch(n){return console.error("WhatsApp launch error:",n),h.error("تعذر فتح تطبيق WhatsApp"),!1}};function C(e){e.CapacitorUtils.Synapse=new Proxy({},{get(s,n){return new Proxy({},{get(t,a){return(i,o,l)=>{const r=e.Capacitor.Plugins[n];if(r===void 0){l(new Error(`Capacitor plugin ${n} not found`));return}if(typeof r[a]!="function"){l(new Error(`Method ${a} not found in Capacitor plugin ${n}`));return}(async()=>{try{const c=await r[a](i);o(c)}catch(c){l(c)}})()}}})}})}function m(e){e.CapacitorUtils.Synapse=new Proxy({},{get(s,n){return e.cordova.plugins[n]}})}function E(e=!1){typeof window>"u"||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!e?C(window):window.cordova!==void 0&&m(window))}var d;(function(e){e.Documents="DOCUMENTS",e.Data="DATA",e.Library="LIBRARY",e.Cache="CACHE",e.External="EXTERNAL",e.ExternalStorage="EXTERNAL_STORAGE",e.ExternalCache="EXTERNAL_CACHE",e.LibraryNoCloud="LIBRARY_NO_CLOUD",e.Temporary="TEMPORARY"})(d||(d={}));var u;(function(e){e.UTF8="utf8",e.ASCII="ascii",e.UTF16="utf16"})(u||(u={}));const p=w("Filesystem",{web:()=>f(()=>import("./web-Bc-Uy4Ib.js"),__vite__mapDeps([0,1,2,3,4,5,6,7])).then(e=>new e.FilesystemWeb)});E();const y=w("Share",{web:()=>f(()=>import("./web-Cu_0eD70.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(e=>new e.ShareWeb)}),v=async(e,s,n)=>{const t=window.AndroidBridge||window.AndroidSpeech;if(t&&typeof t.saveBackupFile=="function")try{const a=decodeURIComponent(escape(atob(s)));if(t.saveBackupFile(e,a))return}catch(a){console.warn("AndroidBridge save failed, trying Capacitor/Web...",a)}if($.isNativePlatform())try{const a=await p.writeFile({path:e,data:s,directory:d.Cache});await y.share({title:e,url:a.uri});return}catch(a){console.error("Native sharing failed, falling back to browser download...",a),n()}else n()};export{u as E,R as a,_ as g,P as o,v as s};
