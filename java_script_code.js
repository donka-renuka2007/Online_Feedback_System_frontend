function feedback_open(){
  localStorage.clear();
  var name=document.getElementById("name").value;
  var rollno=document.getElementById("rollno").value;
  localStorage.setItem("name",name);
  localStorage.setItem("rollno",rollno);
  window.location.href="feedback_page.html";
}