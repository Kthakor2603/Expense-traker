let expenses = [];
let total = 0;

function addtask(){
let name = document.getElementById("name").value;
let amount = Number(document.getElementById("amount").value);
    if(name.trim()==="" || amount<=0){
        return;
    }
    expenses.push({
        name:name,
        amount:amount
    });
   total += amount;
   displayExpenses();

    document.getElementById("name").value="";
    document.getElementById("amount").value="";
}

function displayExpenses(){
  let list = document.getElementById("list");
  list.innerHTML = "";
  for(let i=0;i<expenses.length;i++){
   let li = document.createElement("li");
    li.innerHTML =expenses[i].name+" - ₹"+expenses[i].amount;
            

        list.appendChild(li);
    }

    document.getElementById("total").innerText = total;
}
