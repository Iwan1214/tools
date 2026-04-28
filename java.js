function showTool(id){
  document.querySelectorAll('.tool').forEach(t=>{
    t.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

// Calculator
function calc(op){
  let a = parseFloat(document.getElementById('c1').value);
  let b = parseFloat(document.getElementById('c2').value);
  let r;

  if(op=='+') r=a+b;
  if(op=='-') r=a-b;
  if(op=='*') r=a*b;
  if(op=='/') r=b!=0 ? a/b : "Error";

  document.getElementById('cresult').innerText = r;
}

// Unit Converter
function convert(){
  let v = parseFloat(document.getElementById('unitVal').value);
  let t = document.getElementById('unitType').value;
  let r;

  if(t=='cmtoinch') r = v/2.54;
  if(t=='inchtocm') r = v*2.54;

  document.getElementById('convertResult').innerText = r;
}

// Currency Converter (API)
async function convertMoney(){
  let amount = document.getElementById('amount').value;
  let from = document.getElementById('from').value;
  let to = document.getElementById('to').value;

  if(!amount) return;

  let url = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`;

  try{
    let res = await fetch(url);
    let data = await res.json();

    document.getElementById('moneyResult').innerText =
      "Result: " + data.result + " " + to;

  }catch(e){
    document.getElementById('moneyResult').innerText = "Error loading API";
  }
}

// Timer
function startTimer(){
  let t = parseInt(document.getElementById('time').value);
  let d = document.getElementById('timerDisplay');

  let x = setInterval(()=>{
    d.innerText = t;
    t--;

    if(t < 0){
      clearInterval(x);
      d.innerText = "Done!";
    }
  },1000);
}

// Random
function randomNum(){
  let min = parseInt(document.getElementById('min').value);
  let max = parseInt(document.getElementById('max').value);

  let r = Math.floor(Math.random()*(max-min+1))+min;
  document.getElementById('randResult').innerText = r;
}

// Password
function genPass(){
  let len = parseInt(document.getElementById('len').value);
  let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";
  let pass = "";

  for(let i=0;i<len;i++){
    pass += chars[Math.floor(Math.random()*chars.length)];
  }

  document.getElementById('passResult').innerText = pass;
}