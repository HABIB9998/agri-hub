  const cropFilter = document.getElementById("cropFilter");
  const seasonFilter = document.getElementById("seasonFilter");
  const methodFilter = document.getElementById("methodFilter");

  const items = document.querySelectorAll(".guide-item");

  function filterItems() {
    const crop = cropFilter.value;
    const season = seasonFilter.value;
    const method = methodFilter.value;

    items.forEach(item => {
      let show = true;

      if (crop !== "all" && !item.classList.contains(crop)) {
        show = false;
      }
      if (season !== "all" && !item.classList.contains(season)) {
        show = false;
      }
      if (method !== "all" && !item.classList.contains(method)) {
        show = false;
      }

      item.style.display = show ? "block" : "none";
    });
  }

  cropFilter.addEventListener("change", filterItems);
  seasonFilter.addEventListener("change", filterItems);
  methodFilter.addEventListener("change", filterItems);



// cotact form section 
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let subject = document.getElementById("subject").value.trim();
  let message = document.getElementById("message").value.trim();

  let successMsg = document.getElementById("successMsg");
  let errorMsg = document.getElementById("errorMsg");

  successMsg.classList.add("d-none");
  errorMsg.classList.add("d-none");

  if(name === "" || email === "" || subject === "" || message === ""){
    errorMsg.classList.remove("d-none");
    return;
  }

  // Simple email validation
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email)){
    errorMsg.innerText = "Please enter a valid email address.";
    errorMsg.classList.remove("d-none");
    return;
  }

  successMsg.classList.remove("d-none");

  // reset form
  document.getElementById("contactForm").reset();
});











