const glossary={
  "empenho":"É o registro que reserva uma parte do orçamento para uma despesa que o governo pretende realizar. Ele não significa, sozinho, que o dinheiro já foi pago.",
  "liquidação":"É a etapa em que a administração verifica se o serviço ou produto foi entregue corretamente antes do pagamento.",
  "pagamento":"É a etapa em que o valor é efetivamente pago ao fornecedor ou beneficiário após as etapas anteriores.",
  "dispensa de licitação":"É uma situação prevista em lei em que a administração pode contratar sem realizar uma licitação tradicional, desde que os requisitos legais sejam atendidos.",
  "licitação":"É o processo usado pelo poder público para escolher uma proposta de contratação seguindo regras de competição e critérios definidos.",
  "contrato":"É o instrumento que formaliza direitos, deveres, valores, prazos e condições de uma contratação pública."
};

let budgetChart, monthlyChart;
const budgetCtx=document.getElementById("budgetChart");
const monthlyCtx=document.getElementById("monthlyChart");

budgetChart=new Chart(budgetCtx,{type:"doughnut",data:{labels:["Saúde","Educação","Obras","Administração","Assistência"],datasets:[{data:[31,26,18,13,12]}]},options:{responsive:true,plugins:{legend:{position:"bottom"}}}});
monthlyChart=new Chart(monthlyCtx,{type:"line",data:{labels:["Jan","Fev","Mar","Abr","Mai","Jun"],datasets:[{label:"Despesas (R$ mi)",data:[5.2,6.1,7.0,7.5,8.0,8.8],tension:.35,fill:false}]},options:{responsive:true,plugins:{legend:{display:false}}}});

document.querySelectorAll("[data-alert]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.getElementById("modalText").textContent=btn.dataset.alert;
    document.getElementById("modal").classList.remove("hidden");
  });
});
document.getElementById("closeModal").onclick=()=>document.getElementById("modal").classList.add("hidden");
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")e.currentTarget.classList.add("hidden")});

document.getElementById("chatForm").addEventListener("submit",e=>{
  e.preventDefault();
  const input=document.getElementById("chatInput"), text=input.value.trim();
  if(!text)return;
  const messages=document.getElementById("chatMessages");
  messages.insertAdjacentHTML("beforeend",`<div class="message user">${escapeHtml(text)}</div>`);
  const key=Object.keys(glossary).find(k=>text.toLowerCase().includes(k));
  const answer=key?glossary[key]:"Ainda não tenho esse termo na demonstração. Tente perguntar sobre empenho, liquidação, pagamento, licitação, contrato ou dispensa de licitação.";
  setTimeout(()=>{messages.insertAdjacentHTML("beforeend",`<div class="message bot">${answer}</div>`);messages.scrollTop=messages.scrollHeight},250);
  input.value="";
});
function escapeHtml(value){return value.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));}

document.getElementById("reportForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("reportName").value.trim()||"Não informado";
  const city=document.getElementById("reportCity").value;
  const type=document.getElementById("reportType").value;
  const desc=document.getElementById("reportDescription").value.trim()||"Sem descrição.";
  document.getElementById("reportPreview").innerHTML=`
    <span class="eyebrow">RELATÓRIO PARA REVISÃO</span>
    <h3>Possível ponto de atenção</h3>
    <p><strong>Município:</strong> ${escapeHtml(city)}</p>
    <p><strong>Tipo:</strong> ${escapeHtml(type)}</p>
    <p><strong>Relator:</strong> ${escapeHtml(name)}</p>
    <p><strong>Descrição:</strong><br>${escapeHtml(desc)}</p>
    <hr><p class="form-note"><strong>Importante:</strong> este documento registra um indício e não comprova fraude. Antes de encaminhar, confira documentos e fontes oficiais.</p>
    <button class="btn" onclick="window.print()">Imprimir / salvar em PDF</button>`;
});

let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();deferredPrompt=e;document.getElementById("installBtn").classList.remove("hidden");
});
document.getElementById("installBtn").addEventListener("click",async()=>{
  if(!deferredPrompt)return;
  deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;
  document.getElementById("installBtn").classList.add("hidden");
});

if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("service-worker.js").catch(console.error));}
