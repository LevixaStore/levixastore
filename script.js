const ADMIN_USER = "Levixa@Aman@Meghwal@080972180@Levixa";
const ADMIN_PASS = "Levixa@Aman@Meghwal@080972180@Levixa";

let products = JSON.parse(localStorage.getItem("levixaProducts")) || [];

window.onload = function () {
  if(localStorage.getItem("levixaLoggedIn")==="true"){
    showAdminPanel();
  }
  renderProducts();
};

/* LOGIN MODAL */
function openLogin(){
  document.getElementById("loginModal").style.display="flex";
}

function closeLogin(){
  document.getElementById("loginModal").style.display="none";
}

/* Close when clicking outside */
window.onclick = function(e){
  const modal = document.getElementById("loginModal");
  if(e.target === modal){
    modal.style.display="none";
  }
};

function login(){
  if(username.value===ADMIN_USER && password.value===ADMIN_PASS){
    localStorage.setItem("levixaLoggedIn","true");
    closeLogin();
    showAdminPanel();
  }else{
    alert("Wrong Credentials");
  }
}

function logout(){
  localStorage.removeItem("levixaLoggedIn");
  location.reload();
}

function showAdminPanel(){
  document.getElementById("adminPanel").style.display="block";
  renderAdminProducts();
}

/* PRODUCTS */
function addProduct(){
  const file = pimage.files[0];
  if(!file) return alert("Select Image");

  const reader = new FileReader();
  reader.onload=function(){
    products.push({
      id:Date.now(),
      name:pname.value,
      desc:pdesc.value,
      price:pprice.value,
      category:pcategory.value,
      image:reader.result
    });

    localStorage.setItem("levixaProducts",JSON.stringify(products));
    renderProducts();
    renderAdminProducts();
  };
  reader.readAsDataURL(file);
}

function renderProducts(filter="all"){
  const container=document.getElementById("products");
  container.innerHTML="";

  products.forEach(p=>{
    if(filter==="all"||p.category===filter){
      container.innerHTML+=`
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <h4>₹${p.price}</h4>
        <button onclick="buyNow('${p.name}','${p.price}')">Buy Now</button>
      </div>`;
    }
  });
}

function renderAdminProducts(){
  const container=document.getElementById("adminProducts");
  container.innerHTML="<h3>Added Products</h3>";

  products.forEach(p=>{
    container.innerHTML+=`
    <div class="admin-card">
      <img src="${p.image}">
      <div>${p.name}</div>
      <button onclick="deleteProduct(${p.id})">Delete</button>
    </div>`;
  });
}

function deleteProduct(id){
  products=products.filter(p=>p.id!==id);
  localStorage.setItem("levixaProducts",JSON.stringify(products));
  renderProducts();
  renderAdminProducts();
}

function filterProducts(cat){
  renderProducts(cat);
}

function buyNow(name,price){
  const msg=`Hello Levixa Store, I want to buy ${name} for ₹${price}`;
  window.open(`https://wa.me/919694141867?text=${encodeURIComponent(msg)}`);
}