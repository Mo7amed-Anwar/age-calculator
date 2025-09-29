const dob = document.getElementById("dob");
const result = document.getElementById("result");

dob.addEventListener("change", function() {
  const d = new Date(dob.value), now = new Date();
  let y = now.getFullYear() - d.getFullYear(),
      m = now.getMonth() - d.getMonth(),
      da = now.getDate() - d.getDate();

  if (da < 0) { 
    m--; 
    da += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); 
  }
  if (m < 0) { 
    y--; 
    m += 12; 
  }
  result.textContent = "You are " + y + " years, " + m + " months, and " + da + " days old";
});