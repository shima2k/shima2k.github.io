const $ = s => document.querySelector(s);
let currentExam=null, candidates=[], filtered=[], page=1;
const demo = [
 {stt:1,fullName:"Huỳnh Thanh Bình",sbd:"A1A2001",dob:"",birthplace:"",hometown:"",className:"50TC-TA"},
 {stt:2,fullName:"Nguyễn Hoàng Anh",sbd:"A1A2002",dob:"",birthplace:"",hometown:"",className:"50TC-TA"},
 {stt:3,fullName:"Trần Thị Bích Ngọc",sbd:"A1A2003",dob:"",birthplace:"",hometown:"",className:"50TC-TA"},
 {stt:4,fullName:"Lê Quang Đại",sbd:"A1A2004",dob:"",birthplace:"",hometown:"",className:"50TC-TA"}
];
function renderHome(){
  $("#examGrid").innerHTML=CONFIG.exams.map(e=>`<article class="exam-card">
    <div class="exam-icon" style="background:${({blue:"#d8edff",purple:"#e6e2ff",teal:"#d9f5f0",orange:"#fff0d8"})[e.tone]}">${e.icon.replace(/\n/g,"<br>")}</div>
    <h2>${e.title}</h2>
    <div class="status ${e.open?"open":"closed"}">${e.open?"✓  Đang mở lớp":"⊘  Chưa mở lớp"}</div>
    <button class="card-btn" data-exam="${e.id}" ${e.open?"":"disabled"}>${e.open?"Tra cứu danh sách　›":"Chưa mở lớp"}</button>
  </article>`).join("");
  document.querySelectorAll("[data-exam]").forEach(b=>b.addEventListener("click",()=>openExam(b.dataset.exam)));
  // Closed cards remain informative and show the requested notice when clicked.
  document.querySelectorAll(".exam-card").forEach((card,i)=>{const exam=CONFIG.exams[i];if(!exam.open)card.addEventListener("click",()=>showToast("Hiện tại chưa mở lớp. Vui lòng quay lại sau!"));});
}
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.remove("hidden");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.add("hidden"),3000)}
function normalize(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}
function openExam(id){
 currentExam=CONFIG.exams.find(e=>e.id===id);if(!currentExam)return;
 if(!currentExam.open){showToast("Hiện tại chưa mở lớp. Vui lòng quay lại sau!");return}
 $("#homeView").classList.add("hidden");$("#listView").classList.remove("hidden");
 $("#listTitle").textContent=currentExam.title;$("#crumbName").textContent=currentExam.title;
 $("#searchInput").value="";$("#classFilter").innerHTML='<option value="">Tất cả lớp</option>';
 page=1;loadCandidates();
}
function jsonp(url){
 return new Promise((resolve,reject)=>{
   const cb="cb_"+Math.random().toString(36).slice(2);
   const script=document.createElement("script");
   const timer=setTimeout(()=>{cleanup();reject(new Error("Quá thời gian kết nối dữ liệu."))},15000);
   function cleanup(){clearTimeout(timer);delete window[cb];script.remove()}
   window[cb]=data=>{cleanup();resolve(data)};
   script.onerror=()=>{cleanup();reject(new Error("Không kết nối được Google Sheets. Kiểm tra URL Apps Script."))};
   script.src=url+(url.includes("?")?"&":"?")+"callback="+cb+"&sheet="+encodeURIComponent(currentExam.sheet);
   document.body.appendChild(script);
 });
}
async function loadCandidates(){
 $("#candidateRows").innerHTML='<tr><td colspan="5">Đang tải dữ liệu…</td></tr>';
 try{
  if(CONFIG.apiUrl && !CONFIG.demoMode){
    const data=await jsonp(CONFIG.apiUrl);
    if(!data.ok)throw new Error(data.error||"Không tải được dữ liệu.");
    candidates=data.rows||[];
  }else candidates=demo.map(x=>({...x}));
  $("#countPill").textContent=`${candidates.length} thí sinh`;
  const classes=[...new Set(candidates.map(x=>x.className).filter(Boolean))].sort();
  $("#classFilter").innerHTML='<option value="">Tất cả lớp</option>'+classes.map(c=>`<option>${escapeHtml(c)}</option>`).join("");
  applyFilters();
 }catch(err){$("#candidateRows").innerHTML=`<tr><td colspan="5">${escapeHtml(err.message)}</td></tr>`;$("#countPill").textContent="Chưa tải được dữ liệu"}
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function applyFilters(){
 const q=normalize($("#searchInput").value), cl=$("#classFilter").value;
 filtered=candidates.filter(c=>normalize(c.fullName).includes(q)&&(!cl||c.className===cl));page=1;renderRows();
}
function renderRows(){
 const start=(page-1)*CONFIG.pageSize, rows=filtered.slice(start,start+CONFIG.pageSize);
 $("#candidateRows").innerHTML=rows.map((c,i)=>`<tr data-index="${start+i}"><td>${start+i+1}</td><td><strong>${escapeHtml(c.fullName)}</strong></td><td>${escapeHtml(c.sbd)}</td><td>${escapeHtml(c.className)}</td><td>›</td></tr>`).join("");
 $("#emptyState").classList.toggle("hidden",filtered.length!==0);
 document.querySelectorAll("#candidateRows tr[data-index]").forEach(tr=>tr.addEventListener("click",()=>showDetail(filtered[Number(tr.dataset.index)])));
 $("#pageInfo").textContent=filtered.length?`Hiển thị ${start+1}–${Math.min(start+CONFIG.pageSize,filtered.length)} trong ${filtered.length} thí sinh`:"Không có kết quả";
 const pages=Math.ceil(filtered.length/CONFIG.pageSize);
 $("#pageButtons").innerHTML=Array.from({length:pages},(_,i)=>`<button class="${page===i+1?"active":""}" data-page="${i+1}">${i+1}</button>`).join("");
 document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{page=Number(b.dataset.page);renderRows()}));
}
function showDetail(c){
 $("#detailName").textContent=c.fullName;
 const fields=[["SBD",c.sbd],["Ngày sinh",c.dob],["Nơi sinh",c.birthplace],["Quê quán",c.hometown],["Lớp",c.className]];
 $("#detailFields").innerHTML=fields.map(([k,v])=>`<div><dt>${k}</dt><dd>${escapeHtml(v||"—")}</dd></div>`).join("");
 $("#modalBackdrop").classList.remove("hidden");
}
function closeDetail(){$("#modalBackdrop").classList.add("hidden")}
$("#searchInput").addEventListener("input",applyFilters);$("#classFilter").addEventListener("change",applyFilters);
$("#resetBtn").addEventListener("click",()=>{$("#searchInput").value="";$("#classFilter").value="";applyFilters()});
$("#backBtn").addEventListener("click",()=>{$("#listView").classList.add("hidden");$("#homeView").classList.remove("hidden")});
$("#closeModal").addEventListener("click",closeDetail);$("#doneModal").addEventListener("click",closeDetail);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeDetail()});
$("#helpBtn").addEventListener("click",()=>showToast("Chọn kỳ thi đang mở lớp, nhập họ tên hoặc lọc theo lớp để tra cứu."));
renderHome();