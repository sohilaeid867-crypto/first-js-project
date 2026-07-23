
function checkGrade(){
  let score = Number(document.getElementById("checkGrade").value);
  let result = "";
  if (score > 100 || score<0) {
    result = "Invalid Grade ❌";
  } else if (score >= 90) {
    result = "Excellent ⭐️⭐️⭐️";
  } else if (score >= 75) {
    result = "Very Good ⭐️⭐️";
  } else if (score >= 49) {
    result = "Pass ⭐️";
  } else {
    result = "Fail ❌";
  }
 document.getElementById("result").innerText=result;
}