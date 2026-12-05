// =========================
// INDEX PAGE
// =========================

function openDoor(){

document.body.style.opacity="0";

setTimeout(()=>{

window.location.href="home.html";

},800);

}



// =========================
// BACK BUTTON
// =========================

function goBack(){

window.history.back();

}



// =========================
// MENU DATA
// =========================


const menuData = {
starters: [
"Chicken 65","Paneer Tikka","Veg Manchurian","Chicken Wings","Spring Rolls",
"Crispy Corn","Garlic Prawns","Chicken Lollipop","Hot & Sour Soup","Veg Soup",
"Tandoori Chicken","Fish Fry","Momos","Samosa","Aloo Tikki"
],
main: [
"Royal Biryani","Chicken Biryani","Mutton Biryani","Butter Chicken","Paneer Butter Masala",
"Chicken Curry","Veg Fried Rice","Egg Fried Rice","Special Thali","Hyderabadi Dum Biryani",
"Kadai Chicken","Mushroom Masala","Dal Tadka","Fish Curry","Veg Meals"
],
desserts: [
"Ice Cream","Chocolate Cake","Gulab Jamun","Brownie","Rasmalai","Fruit Salad",
"Cheesecake","Kheer","Black Forest Cake","Donut","Red Velvet Cake","Falooda",
"Caramel Pudding","Custard","Chocolate Mousse"
],
drinks: [
"Cold Coffee","Fresh Juice","Milk Shake","Mocktail","Lemon Soda","Tea","Coffee",
"Mango Juice","Strawberry Shake","Lassi","Orange Juice","Apple Juice","Blue Lagoon",
"Iced Tea","Energy Drink"
],
bar: [
"Beer","Wine","Red Wine","White Wine","Mojito","Martini","Whiskey Mocktail",
"Vodka Mix","Rum Punch","Tequila Shot","Gin Tonic","Sangria","Cocktail Special",
"Beer Pint","Irish Coffee"
]
};

// Individual menu pricing in INR. Adjust these values to match the restaurant's actual menu.
const menuPrices = {
"Chicken 65":249,"Paneer Tikka":229,"Veg Manchurian":199,"Chicken Wings":279,"Spring Rolls":169,
"Crispy Corn":179,"Garlic Prawns":329,"Chicken Lollipop":269,"Hot & Sour Soup":149,"Veg Soup":129,
"Tandoori Chicken":349,"Fish Fry":299,"Momos":159,"Samosa":79,"Aloo Tikki":119,
"Royal Biryani":349,"Chicken Biryani":279,"Mutton Biryani":369,"Butter Chicken":329,"Paneer Butter Masala":259,
"Chicken Curry":289,"Veg Fried Rice":189,"Egg Fried Rice":209,"Special Thali":299,"Hyderabadi Dum Biryani":319,
"Kadai Chicken":319,"Mushroom Masala":239,"Dal Tadka":179,"Fish Curry":299,"Veg Meals":199,
"Ice Cream":99,"Chocolate Cake":149,"Gulab Jamun":89,"Brownie":139,"Rasmalai":119,
"Fruit Salad":129,"Cheesecake":189,"Kheer":99,"Black Forest Cake":159,"Donut":89,
"Red Velvet Cake":169,"Falooda":149,"Caramel Pudding":119,"Custard":99,"Chocolate Mousse":159,
"Cold Coffee":129,"Fresh Juice":99,"Milk Shake":139,"Mocktail":159,"Lemon Soda":69,
"Tea":39,"Coffee":59,"Mango Juice":109,"Strawberry Shake":149,"Lassi":89,
"Orange Juice":99,"Apple Juice":119,"Blue Lagoon":149,"Iced Tea":99,"Energy Drink":129,
"Beer":249,"Wine":399,"Red Wine":449,"White Wine":429,"Mojito":179,"Martini":299,
"Whiskey Mocktail":169,"Vodka Mix":279,"Rum Punch":229,"Tequila Shot":299,"Gin Tonic":279,
"Sangria":249,"Cocktail Special":329,"Beer Pint":199,"Irish Coffee":189
};

const menuImages = {
  "Chicken 65": "https://146554676.cdn6.editmysite.com/uploads/1/4/6/5/146554676/276AGHCHXLRUG7TBD7Q7L7D4.jpeg",
  "Paneer Tikka": "https://b.zmtcdn.com/data/dish_photos/09b/2620dc6c5c1cb53d301ffb8c90ccc09b.jpg",
  "Veg Manchurian": "https://vegplatter.in/files/public/images/partner/menu/17/veg%20manchurian_0.jpg",
  "Chicken Wings": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/3/24/816658f0-a777-4560-b17e-2a8334611322_55a9dbbf-33b9-435e-9364-c954202580a1.jpeg",
  "Spring Rolls": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_400/wkvigru0q9bsmumogjn9",
  "Crispy Corn": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_240%2Ch_240/wapeaowanogsoqosnev6",
  "Garlic Prawns": "https://d1w7312wesee68.cloudfront.net/_p32bcQNVS7FM8fX2iZfbYKyBsooGDFUJxaMwdjx-nY/ext%3Awebp/quality%3A85/c%3A1402%3A1107%3Ace%3A0%3A-7/plain/s3%3A/toast-sites-resources-prod/restaurantImages/81effb64-3a98-4eee-ba10-f3b20ff68c45/ChatGPTImageJun23202603_12_28PM.png",
  "Chicken Lollipop": "https://mybiriyanitpt.com/menu-items/chicken_lollipop.png",
  "Hot & Sour Soup": "https://static.goto-where.com/8668gw-menu-highlight-6.jpg",
  "Veg Soup": "https://www.sangeetha.com.hk/assets/dishes/vegetable-clear-soup-sm.webp",
  "Tandoori Chicken": "https://samsarawarlingham.co.uk/img/gallery5.jpg",
  "Fish Fry": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2025/9/2/e53c8e24-cd89-455c-8e5e-0d2596f718f3_d258bc22-55f6-413c-b679-ace50cdcd6ee.jpg_compressed",
  "Momos": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_366%2Ce_grayscale/vuygl4mrkquhg0ma5dqv",
  "Samosa": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/eywhplt5cssvywgp6j23",
  "Aloo Tikki": "https://sinfullyspicy.com/wp-content/uploads/2024/10/4-6.jpg",
  "Royal Biryani": "https://charminarbiryanihouse.lovable.app/assets/made-to-order-BwGcmDWO.jpg",
  "Chicken Biryani": "https://images.pexels.com/photos/20642812/pexels-photo-20642812.jpeg",
  "Mutton Biryani": "https://antera.com.au/assets/images/dishes/mutton_biryani.jpg",
  "Butter Chicken": "https://static.toiimg.com/thumb/53205522.cms?imgsize=302803&width=800&height=800",
  "Paneer Butter Masala": "https://d1w7312wesee68.cloudfront.net/L9vCLBiDVXZWRcwPXoGzuTR8EAsH0ORgo172RvYXKls/ext%3Awebp/quality%3A85/plain/s3%3A/toast-sites-resources-prod/restaurantImages/81effb64-3a98-4eee-ba10-f3b20ff68c45/ChatGPTImageJun23202603_14_42PM.png",
  "Chicken Curry": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/7/2/a21c3f0e-eccb-42a2-9802-afb9cc1ca1ab_fc199cfe-edc0-4077-b562-b573aeaccd20.jpg",
  "Veg Fried Rice": "https://image.cdn.shpy.in/299322/SKU-0156_0-1723623360567.jpg?format=webp",
  "Egg Fried Rice": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2024/9/8/04c3a0b6-bdd5-48cb-bb39-60926291d361_fd8a7b2b-2742-41d8-b900-3fb7fcb8c693.jpg",
  "Special Thali": "https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/bycr7qhntcdzglsfshwm",
  "Hyderabadi Dum Biryani": "https://images.pexels.com/photos/28674660/pexels-photo-28674660.jpeg",
  "Kadai Chicken": "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/kadhai_chicken.jpg",
  "Mushroom Masala": "https://shetkariwada.com/images/mushroom-masala.jpg",
  "Dal Tadka": "https://www.eitanbernath.com/wp-content/uploads/2020/03/Yellow-Dal-4x5-1-LOW-RES-819x1024.jpg",
  "Fish Curry": "https://assets.touch2success.com/static/64430df675b017dcbada4a3e5edf5de1/img/1727528205phpBmDPud.jpg",
  "Veg Meals": "https://www.iyengarcaterers.com/images/img3.jpg",
  "Ice Cream": "https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg",
  "Chocolate Cake": "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
  "Gulab Jamun": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/jngohauwvg4uh81hygnb",
  "Brownie": "https://globalsolusiingredia.com/images/posts/62c7298835be1.jpeg",
  "Rasmalai": "https://sendgiftstopakistan.ca/cdn/shop/files/1-dozen-12-pcs-ka-creamy-aromatic-aur-elegant-dessert-yeh-rasmalai-ka-selection-reputable-vendors-ki-taraf-se-curated-kiya-gaya-hai-jo-apni-quality-aur-consistency-ke-liye-jaane-jaat.png?v=1763944317&width=3840",
  "Fruit Salad": "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg",
  "Cheesecake": "https://www.tamingtwins.com/wp-content/uploads/2023/06/image-55-500x500.jpeg",
  "Kheer": "https://www.indianveggiedelight.com/wp-content/uploads/2017/08/rice-kheer-instant-pot-featured-image.jpg",
  "Black Forest Cake": "https://s2.best-wallpaper.net/wallpaper/1280x1024/1608/Black-forest-cake-chocolate-cherries_1280x1024.jpg",
  "Donut": "https://dinnersdishesanddesserts.com/wp-content/uploads/2020/05/Donuts-4.jpg",
  "Red Velvet Cake": "https://www.urbanbakes.com/wp-content/uploads/2022/12/Peppermint-Red-Velvet-Cake-URBAN-BAKES-2.1.jpg",
  "Falooda": "https://www.akshayglobalcuisine.com/images/falooda.png",
  "Caramel Pudding": "https://recipe.aruyo.site/assets/recipe/pudding.jpg",
  "Custard": "https://vismaifood.com/storage/app/uploads/public/68a/a41/095/thumb__700_0_0_0_auto.jpg",
  "Chocolate Mousse": "https://redcurrantbakery.com/wp-content/uploads/2024/02/IMG_1230-scaled.jpg",
  "Cold Coffee": "https://mytastycurry.com/wp-content/uploads/2020/04/Cafe-style-cold-coffee-with-icecream.jpg",
  "Fresh Juice": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
  "Milk Shake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
  "Mocktail": "https://mocktail.net/wp-content/uploads/2021/10/Blue-Mocktail-Recipe_ig.jpg",
  "Lemon Soda": "https://www.absolutdrinks.com/wp-content/uploads/ingredient_lemon-lime-soda_1x1_ed30494f88b163aa1ac8114db3282789.jpg",
  "Tea": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600",
  "Coffee": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
  "Mango Juice": "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600",
  "Strawberry Shake": "https://cdn.mygingergarlickitchen.com/images/800px/800px-recipes-Strawberry-Cake-Shake-anupama-paliwal-my-ginger-garlic-kitchen-9.jpg",
  "Lassi": "https://www.indianveggiedelight.com/wp-content/uploads/2023/01/sweet-lassi-recipe.jpg",
  "Orange Juice": "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=600",
  "Apple Juice": "https://images.jdmagicbox.com/quickquotes/images_main/mtc1odgwntc5na-1758805794-o5o8gdvz.jpg",
  "Blue Lagoon": "https://images.unsplash.com/photo-1685156330898-88eb2fdd66aa?w=600",
  "Iced Tea": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
  "Energy Drink": "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=600",
  "Beer": "https://beerconnoisseurstore.com/cdn/shop/products/pint-glassbritish-style-imperial-beer-glassesset-of-4english-pub-style-ale-glasswareunique-design-lager-drinking-glasseseasy-stacking-in-the-cupboard-18-oz-set--528371_500x500.jpg?v=1670642499",
  "Wine": "https://img.magnific.com/premium-photo/png-glass-wine-bottle-drink-white-background_53876-876553.jpg?q=80&semt=ais_hybrid&w=740",
  "Red Wine": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600",
  "White Wine": "https://img.magnific.com/premium-photo/png-glass-wine-bottle-drink-white-background_53876-876553.jpg?q=80&semt=ais_hybrid&w=740",
  "Mojito": "https://skotlander.com/cdn/shop/articles/Mojito_d983a951-8ed0-4492-922f-dced6c9495da.webp?v=1738236787",
  "Martini": "https://www.doylecollection.com/var/doyle/storage/images/media/doyle-redesign/images/blog/kensington/cocktails-with-alessandro-image-3/104835-1-eng-US/cocktails-with-alessandro-image-3.png",
  "Whiskey Mocktail": "https://images.getbento.com/accounts/a81cd933df59eaf4e2af063d4cf2ef66/media/images/7682850616Manhattan..jpg?auto=compress,format&cs=origin&fit=max&h=1800&w=1800",
  "Vodka Mix": "https://hips.hearstapps.com/hmg-prod/images/delish-220517-dirty-shirley-cocktail-001-ab-web-1657145301.jpg?crop=0.871xw%3A0.872xh%3B0.0782xw%2C0.0749xh",
  "Rum Punch": "https://d2aq0yf1s46hyj.cloudfront.net/therandomrecipe/drinks/50.png",
  "Tequila Shot": "https://m.media-amazon.com/images/I/71OhobZri4L.jpg",
  "Gin Tonic": "https://drinkit.art/_next/image?q=75&url=%2Fimages%2Fcocktails%2Fgin-tonic.png&w=3840",
  "Sangria": "https://www.simplyhappyfoodie.com/wp-content/uploads/2017/07/Fruity-Red-Sangria-4.jpg",
  "Cocktail Special": "https://punchdrink.com/wp-content/uploads/2014/10/artists-special.jpg",
  "Beer Pint": "https://beerconnoisseurstore.com/cdn/shop/products/pint-glassbritish-style-imperial-beer-glassesset-of-4english-pub-style-ale-glasswareunique-design-lager-drinking-glasseseasy-stacking-in-the-cupboard-18-oz-set--528371_500x500.jpg?v=1670642499",
  "Irish Coffee": "https://cdnimg.webstaurantstore.com/images/products/large/132234/814142.jpg"
};

// Every menu item uses its own supplied direct image URL.
// Images are displayed remotely in the browser; no image files are downloaded.
function getDishImage(name) {
  return menuImages[name] || "";
}

function showCategory(category) {
  const box = document.getElementById("foodContainer");
  if (!box || !menuData[category]) return;

  box.innerHTML = "";

  menuData[category].forEach(item => {
    const card = document.createElement("article");
    card.className = "food-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "food-image-wrap";

    const img = document.createElement("img");
    img.src = getDishImage(item);
    img.alt = item + " food photograph";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.onerror = function () {
      this.style.display = "none";
      imageWrap.classList.add("food-image-fallback");
      imageWrap.textContent = "Image could not be loaded";
    };
    imageWrap.appendChild(img);

    const title = document.createElement("h3");
    title.textContent = item;

    const price = document.createElement("p");
    price.className = "food-price";
    price.textContent = "₹" + (menuPrices[item] || 199);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "add-cart-btn";
    button.textContent = "Add To Cart";
    button.addEventListener("click", function () {
      addCart(item, this);
    });

    card.append(imageWrap, title, price, button);
    box.appendChild(card);
  });
}

// =========================
// CART
// =========================


let cart = JSON.parse(localStorage.getItem("cart")) || [];
// Keep previously added items aligned with the latest menu pricing.
cart = cart.map(item => ({...item, price: menuPrices[item.name] || item.price || 199, image: getDishImage(item.name) || item.image || ""}));
localStorage.setItem("cart", JSON.stringify(cart));






function addCart(name,btn){


let item =
cart.find(x=>x.name===name);



if(item){


item.qty++;

}

else{


cart.push({


name:name,

price:menuPrices[name] || 199,

qty:1,

image: getDishImage(name)


});


}



localStorage.setItem(

"cart",

JSON.stringify(cart)

);



// GREEN BUTTON


btn.style.background="green";

btn.style.color="white";

btn.innerHTML="Added ✓";



}








function openCart(){

window.location.href="cart.html";

}







// =========================
// LOAD CART
// =========================


function loadCart(){


let box=document.getElementById("cartItems");


if(!box)
return;



box.innerHTML="";


let total=0;



cart.forEach((item,index)=>{


total += item.price*item.qty;



box.innerHTML += `



<div class="cart-item">


<img src="${item.image || ""}" alt="${item.name} food photograph">



<h3>${item.name}</h3>



<p>

₹${item.price}

</p>




<button onclick="changeQty(${index},-1)">

-

</button>



${item.qty}



<button onclick="changeQty(${index},1)">

+

</button>




<button onclick="removeItem(${index})">

Remove

</button>



</div>



`;





});




document.getElementById("totalAmount").innerHTML=total;



}








function changeQty(index,value){


cart[index].qty += value;



if(cart[index].qty < 1){

cart[index].qty=1;

}



saveCart();


loadCart();



}








function removeItem(index){


cart.splice(index,1);


saveCart();


loadCart();


}







function saveCart(){


localStorage.setItem(

"cart",

JSON.stringify(cart)

);


}









// =========================
// ORDER
// =========================


function showOnline(){


document.getElementById("onlineForm")
.style.display="block";


document.getElementById("offlineForm")
.style.display="none";


}





function showOffline(){


document.getElementById("offlineForm")
.style.display="block";


document.getElementById("onlineForm")
.style.display="none";


}








function placeOnlineOrder(){


document.getElementById("successBox")
.style.display="block";


}





function placeOfflineOrder(){


document.getElementById("successBox")
.style.display="block";


}







function historyExplore(){


alert(

"M³ Restaurant history: A place created with passion for premium food, luxury ambience and unforgettable memories."

);


}






function recipeExplore(){


alert(

"Chef recipes and cooking videos will be available here."

);


}







// LOAD CART AUTOMATICALLY


window.onload=function(){

loadCart();

}


function submitFeedback(){


window.location.href="home.html";


}

// =====================================================
// M³ ENHANCEMENTS — FRONTEND DEMO WITH LOCALSTORAGE
// =====================================================
const M3 = {
  category: "starters",
  coupon: "",
  rating: 0,
  vegItems: new Set(["Paneer Tikka","Veg Manchurian","Spring Rolls","Crispy Corn","Veg Soup","Momos","Samosa","Aloo Tikki","Veg Fried Rice","Special Thali","Mushroom Masala","Dal Tadka","Veg Meals","Ice Cream","Chocolate Cake","Gulab Jamun","Brownie","Rasmalai","Fruit Salad","Cheesecake","Kheer","Black Forest Cake","Donut","Red Velvet Cake","Falooda","Caramel Pudding","Custard","Chocolate Mousse","Fresh Juice","Milk Shake","Mocktail","Lemon Soda","Tea","Coffee","Mango Juice","Strawberry Shake","Lassi","Orange Juice","Apple Juice","Blue Lagoon","Iced Tea","Energy Drink","Wine","Red Wine","White Wine","Mojito","Martini","Whiskey Mocktail","Vodka Mix","Rum Punch","Tequila Shot","Gin Tonic","Sangria","Cocktail Special","Beer Pint","Irish Coffee"])
};
function m3Read(key, fallback){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch(e){ return fallback; } }
function m3Write(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
function m3Escape(value){ return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function m3Cart(){ return m3Read("cart", []); }
function m3SaveCart(items){ cart = items; m3Write("cart", items); updateCartCount(); }
function updateCartCount(){
  const el=document.getElementById("navCartCount");
  if(el) el.textContent=m3Cart().reduce((n,x)=>n+(Number(x.qty)||0),0);
}
function toggleTheme(){
  document.body.classList.toggle("light-mode");
  localStorage.setItem("m3Theme",document.body.classList.contains("light-mode")?"light":"dark");
}
function applySavedTheme(){
  if(localStorage.getItem("m3Theme")==="light") document.body.classList.add("light-mode");
}
function isVeg(item){ return M3.vegItems.has(item); }
function isPopular(item){ return ["Chicken 65","Paneer Tikka","Chicken Biryani","Royal Biryani","Butter Chicken","Gulab Jamun","Cold Coffee","Mojito"].includes(item); }
function renderMenuFilter(){
  const box=document.getElementById("foodContainer");
  if(!box) return;
  const q=(document.getElementById("menuSearch")?.value||"").toLowerCase().trim();
  const diet=document.getElementById("dietFilter")?.value||"all";
  const sort=document.getElementById("sortMenu")?.value||"default";
  let items=[...(menuData[M3.category]||[])].filter(n=>n.toLowerCase().includes(q));
  if(diet==="veg") items=items.filter(isVeg);
  if(diet==="nonveg") items=items.filter(n=>!isVeg(n));
  if(diet==="favourites") items=items.filter(n=>m3Read("m3Favourites",[]).includes(n));
  if(sort==="low") items.sort((a,b)=>menuPrices[a]-menuPrices[b]);
  if(sort==="high") items.sort((a,b)=>menuPrices[b]-menuPrices[a]);
  if(sort==="name") items.sort((a,b)=>a.localeCompare(b));
  box.innerHTML="";
  if(!items.length){box.innerHTML='<p class="empty-state">No dishes match your search.</p>';return;}
  const favourites=m3Read("m3Favourites",[]);
  items.forEach(item=>{
    const card=document.createElement("article"); card.className="food-card";
    const wrap=document.createElement("div"); wrap.className="food-image-wrap";
    const img=document.createElement("img"); img.src=getDishImage(item); img.alt=item+" food photo"; img.loading="lazy"; img.referrerPolicy="no-referrer";
    img.onerror=()=>{img.style.display="none";wrap.classList.add("food-image-fallback");wrap.textContent="Image unavailable";};
    wrap.appendChild(img); wrap.style.cursor="pointer"; wrap.onclick=()=>openFoodDetails(item);
    const title=document.createElement("h3"); title.textContent=item; title.style.cursor="pointer"; title.onclick=()=>openFoodDetails(item);
    const tags=document.createElement("div"); tags.className="food-tags";
    tags.innerHTML=(isVeg(item)?'<span class="veg-tag">VEG</span>':'<span class="nonveg-tag">NON-VEG</span>')+(isPopular(item)?'<span class="popular-tag">★ CHEF PICK</span>':'');
    const desc=document.createElement("p"); desc.className="food-description"; desc.textContent="";
    const price=document.createElement("p"); price.className="food-price"; price.textContent="₹"+(menuPrices[item]||199);
    const reviewSummary=document.createElement("div"); reviewSummary.className="dish-review-summary"; reviewSummary.innerHTML=dishReviewSummary(item);
    const reviewBtn=document.createElement("button"); reviewBtn.type="button"; reviewBtn.className="dish-review-btn"; reviewBtn.textContent="☆ Rate & Review"; reviewBtn.onclick=()=>writeDishReview(item);
    const actions=document.createElement("div"); actions.className="food-actions";
    const add=document.createElement("button"); add.textContent="Add to Cart"; add.onclick=()=>addCart(item,add);
    const fav=document.createElement("button"); fav.className="favourite-btn"; fav.textContent=favourites.includes(item)?"♥":"♡"; fav.title="Save favourite"; fav.onclick=()=>toggleFavourite(item,fav);
    actions.append(add,fav); card.append(wrap,tags,title,price,reviewSummary,reviewBtn,actions); box.appendChild(card);
  });
  updateCartCount();
}
function showCategory(category){
  if(!menuData[category]) return;
  M3.category=category;
  const search=document.getElementById("menuSearch"); if(search) search.value="";
  renderMenuFilter();
}
function toggleFavourite(name,btn){
  let fav=m3Read("m3Favourites",[]);
  fav=fav.includes(name)?fav.filter(x=>x!==name):[...fav,name];
  m3Write("m3Favourites",fav); if(btn) btn.textContent=fav.includes(name)?"♥":"♡";
}
function addCart(name,btn){
  const items=m3Cart(); const found=items.find(x=>x.name===name);
  if(found) found.qty=(Number(found.qty)||1)+1;
  else items.push({name,price:menuPrices[name]||199,qty:1,image:getDishImage(name)});
  m3SaveCart(items);
  let recent=m3Read("m3Recent",[]); recent=[name,...recent.filter(x=>x!==name)].slice(0,6); m3Write("m3Recent",recent); renderRecent();
  if(btn){const old=btn.textContent;btn.textContent="Added ✓";btn.classList.add("added");setTimeout(()=>{btn.textContent=old;btn.classList.remove("added");},900);}
}
function renderRecent(){
  const el=document.getElementById("recentItems"); if(!el)return;
  const recent=m3Read("m3Recent",[]);
  el.innerHTML=recent.length?'<strong>Recently viewed / added:</strong> '+recent.map(n=>'<button class="recent-chip" onclick="addCart('+JSON.stringify(n)+',this)">'+m3Escape(n)+'</button>').join(""):"";
}
function openCart(){window.location.href="cart.html";}
function cartTotals(){
  const subtotal=m3Cart().reduce((s,x)=>s+(Number(x.price)||0)*(Number(x.qty)||1),0);
  const discount=M3.coupon==="M3WELCOME"?Math.round(subtotal*.10):0;
  const delivery=subtotal>0? (subtotal>=499?0:40):0;
  const taxable=Math.max(0,subtotal-discount);
  const gst=Math.round(taxable*.05);
  return {subtotal,discount,delivery,gst,total:taxable+gst+delivery};
}
function loadCart(){
  const box=document.getElementById("cartItems"); if(!box)return;
  const items=m3Cart(); box.innerHTML="";
  if(!items.length) box.innerHTML='<p class="empty-state">Your cart is empty. <a href="menu.html">Explore our menu</a>.</p>';
  items.forEach((item,index)=>{
    const row=document.createElement("div");row.className="cart-item";
    row.innerHTML='<img src="'+m3Escape(item.image||getDishImage(item.name))+'" alt="'+m3Escape(item.name)+'" onerror="this.style.display=\'none\'"><div class="cart-item-info"><h3>'+m3Escape(item.name)+'</h3><p>₹'+Number(item.price||0)+' each</p><p class="line-total">Line total: ₹'+(Number(item.price||0)*Number(item.qty||1))+'</p></div><div class="quantity-controls"><button onclick="changeQty('+index+',-1)">−</button><strong>'+Number(item.qty||1)+'</strong><button onclick="changeQty('+index+',1)">+</button><button class="remove-btn" onclick="removeItem('+index+')">Remove</button></div>';
    box.appendChild(row);
  });
  const t=cartTotals(); const summary=document.getElementById("cartSummary");
  if(summary) summary.innerHTML='<p>Subtotal: ₹'+t.subtotal+'</p><p>Discount: −₹'+t.discount+'</p><p>GST (5%): ₹'+t.gst+'</p><p>Delivery: '+(t.delivery?'₹'+t.delivery:'FREE')+'</p>';
  const total=document.getElementById("totalAmount");if(total)total.textContent=t.total;
  updateCartCount(); renderTracking();
}
function changeQty(index,delta){const items=m3Cart();if(!items[index])return;items[index].qty=Math.max(1,(Number(items[index].qty)||1)+delta);m3SaveCart(items);loadCart();}
function removeItem(index){const items=m3Cart();items.splice(index,1);m3SaveCart(items);loadCart();}
function saveCart(){m3SaveCart(m3Cart());}
function applyCoupon(){
  const code=(document.getElementById("couponCode")?.value||"").trim().toUpperCase();
  const msg=document.getElementById("couponMessage");
  if(code==="M3WELCOME"){M3.coupon=code;localStorage.setItem("m3Coupon",code);if(msg)msg.textContent="10% welcome discount applied!";}else{M3.coupon="";localStorage.removeItem("m3Coupon");if(msg)msg.textContent="Invalid coupon. Try M3WELCOME.";}
  loadCart();
}
function showOnline(){document.getElementById("onlineForm").style.display="block";document.getElementById("offlineForm").style.display="none";}
function showOffline(){document.getElementById("offlineForm").style.display="block";document.getElementById("onlineForm").style.display="none";}
function createOrder(type,customer,details){
  const items=m3Cart();if(!items.length){alert("Please add items to your cart first.");return null;}
  const t=cartTotals();const order={id:"M3-"+Date.now().toString().slice(-8),type,customer,details,items:items.map(x=>({...x})),...t,status:"Order Placed",createdAt:new Date().toLocaleString()};
  const orders=m3Read("m3Orders",[]);orders.unshift(order);m3Write("m3Orders",orders);localStorage.setItem("m3LastOrder",order.id);m3SaveCart([]);return order;
}
function showOrderSuccess(order, message){
  const box=document.getElementById("successBox");if(box)box.style.display="block";
  const msg=document.getElementById("successMessage");if(msg)msg.textContent=message;
  const ref=document.getElementById("orderReference");if(ref)ref.textContent="Reference: "+order.id;
  let inv=document.getElementById("successInvoice");if(!inv&&box){inv=document.createElement("button");inv.id="successInvoice";inv.textContent="Print / Save Invoice as PDF";box.appendChild(inv);}if(inv)inv.onclick=()=>downloadInvoice(order.id);
  const wa=document.getElementById("whatsappOrder");
  if(wa){const lines=order.items.map(x=>x.name+" x"+x.qty+" (₹"+x.price+")").join(", ");wa.href="https://wa.me/?text="+encodeURIComponent("M³ Restaurant "+order.type+" "+order.id+" | "+lines+" | Total ₹"+order.total);wa.textContent="Share order on WhatsApp";}
  loadCart();
}
function placeOnlineOrder(){
  const name=document.getElementById("customerName")?.value.trim(),address=document.getElementById("location")?.value.trim(),phone=document.getElementById("phone")?.value.trim(),payment=document.getElementById("payment")?.value;
  if(!name||!address||!phone){alert("Please complete your name, delivery address and phone number.");return;}
  if(!/^[0-9+\-\s]{8,15}$/.test(phone)){alert("Enter a valid phone number.");return;}
  const order=createOrder("Delivery",name,{address,phone,payment});
  if(order)showOrderSuccess(order,"Your delivery order has been saved in this browser. Payment selection: "+payment+".");
}
function placeOfflineOrder(){
  const name=document.getElementById("bookingName")?.value.trim(),phone=document.getElementById("bookingPhone")?.value.trim(),date=document.getElementById("bookingDate")?.value,time=document.getElementById("bookingTime")?.value,guests=Number(document.getElementById("guestCount")?.value||0),table=document.getElementById("tableNumber")?.value.trim();
  if(!name||!phone||!date||!time||guests<1){alert("Please complete all required reservation details.");return;}
  if(!/^[0-9+\\-\\s]{8,15}$/.test(phone)){alert("Please enter a valid phone number.");return;}
  const today=new Date();today.setHours(0,0,0,0);
  const selectedDate=new Date(date+"T00:00:00");
  if(selectedDate<today){alert("Please select today or a future reservation date.");return;}
  if(time<"11:00"||time>"22:00"){alert("Please choose a reservation time between 11:00 AM and 10:00 PM.");return;}
  if(guests>20){alert("Reservations are limited to 20 guests per booking.");return;}
  if(date===((d)=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"))(new Date())){
    const now=new Date();const [hh,mm]=time.split(":").map(Number);
    if(hh*60+mm < now.getHours()*60+now.getMinutes()+30){alert("For today's booking, please choose a time at least 30 minutes from now.");return;}
  }
  const booking={id:"M3-RES-"+Date.now().toString().slice(-7),name,phone,date,time,guests,table,status:"Confirmed",createdAt:new Date().toLocaleString()};
  const bookings=m3Read("m3Bookings",[]);bookings.unshift(booking);m3Write("m3Bookings",bookings);
  const box=document.getElementById("successBox");if(box)box.style.display="block";
  const msg=document.getElementById("successMessage");if(msg)msg.textContent="Table reservation saved locally for "+date+" at "+time+" ("+guests+" guests).";
  const ref=document.getElementById("orderReference");if(ref)ref.textContent="Reservation ID: "+booking.id;
}
function renderTracking(){
  const el=document.getElementById("trackingPanel");if(!el)return;
  const orders=m3Read("m3Orders",[]);const id=localStorage.getItem("m3LastOrder");const order=orders.find(o=>o.id===id);
  if(!order){el.innerHTML=orders.length?'<h3>Recent order</h3><p>'+m3Escape(orders[0].id)+' — '+m3Escape(orders[0].status)+'</p>':"";return;}
  const stages=["Order Placed","Preparing","Ready for Pickup","Out for Delivery","Delivered"];
  const idx=stages.indexOf(order.status);
  el.innerHTML='<h3>Track your order: '+m3Escape(order.id)+'</h3><div class="tracking-steps">'+stages.map((s,i)=>'<span class="'+(i<=idx?'complete':'')+'">'+m3Escape(s)+'</span>').join("")+'</div><p>Status: <strong>'+m3Escape(order.status)+'</strong></p><button onclick="downloadInvoice(\''+order.id+'\')">Download Invoice</button>';
}
function downloadInvoice(orderId){
  const order=m3Read("m3Orders",[]).find(o=>o.id===orderId);if(!order)return;
  const rows=order.items.map(x=>`<tr><td>${m3Escape(x.name)}</td><td>${x.qty}</td><td>₹${x.price}</td><td>₹${x.price*x.qty}</td></tr>`).join("");
  const w=window.open("","_blank","width=800,height=900");
  if(!w){alert("Please allow pop-ups to print your invoice.");return;}
  w.document.write(`<!DOCTYPE html><html><head><title>${order.id} Invoice</title><style>body{font:15px Arial;color:#222;padding:35px}h1{color:#9b7620}table{width:100%;border-collapse:collapse;margin:25px 0}td,th{padding:12px;border-bottom:1px solid #ddd;text-align:left}.total{text-align:right;font-size:20px;font-weight:bold}.muted{color:#666}@media print{button{display:none}}</style></head><body><h1>M³ LUXURY RESTAURANT</h1><h2>Order Invoice</h2><p>Order ID: ${order.id}<br>Date: ${m3Escape(order.createdAt)}<br>Customer: ${m3Escape(order.customer)}</p><table><thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table><p>Subtotal: ₹${order.subtotal}</p><p>Discount: ₹${order.discount}</p><p>GST: ₹${order.gst}</p><p>Delivery: ₹${order.delivery}</p><p class="total">Total: ₹${order.total}</p><p class="muted">Thank you for dining with M³.</p><button onclick="window.print()">Print / Save as PDF</button></body></html>`);
  w.document.close();
}
function historyExplore(){window.location.href="about.html";}
function recipeExplore(){window.location.href="gallery.html";}
function rate(value){M3.rating=value;document.querySelectorAll(".rating span").forEach((s,i)=>s.style.color=i<value?"#d4af37":"#777");}
function submitFeedback(){
  const name=document.getElementById("feedName")?.value.trim(),message=document.getElementById("feedMessage")?.value.trim();
  if(!name||!message||!M3.rating){alert("Please enter your name, feedback and rating.");return;}
  const feedback=m3Read("m3Feedback",[]);feedback.unshift({name,message,rating:M3.rating,date:new Date().toLocaleString()});m3Write("m3Feedback",feedback);
  alert("Thank you! Your feedback has been saved.");document.getElementById("feedName").value="";document.getElementById("feedMessage").value="";rate(0);
}

// =====================================================
// SELECTED CUSTOMER FEATURES: DETAILS, TABLES, INVOICE,
// PROFILE, LOYALTY REWARDS AND COMBO OFFERS
// =====================================================
const M3Combos=[
 {name:"Biryani Feast",items:["Chicken Biryani","Gulab Jamun","Fresh Juice"],price:449,description:"A satisfying biryani meal with dessert and a refreshing juice."},
 {name:"Veg Delight",items:["Paneer Tikka","Veg Fried Rice","Lassi"],price:399,description:"A vegetarian favourite combo for a delicious meal."},
 {name:"Sweet Treat",items:["Chocolate Cake","Ice Cream","Cold Coffee"],price:299,description:"A dessert and coffee combo for your sweet cravings."}
];
const foodDescriptions={
 "Chicken 65":"Crispy, spicy chicken bites tossed with aromatic South Indian spices.",
 "Paneer Tikka":"Marinated paneer cubes grilled with peppers and traditional spices.",
 "Chicken Biryani":"Fragrant basmati rice layered with spiced chicken and herbs.",
 "Butter Chicken":"Tender chicken simmered in a rich, creamy tomato gravy.",
 "Gulab Jamun":"Soft milk-solid dumplings soaked in fragrant sugar syrup.",
 "Chocolate Mousse":"A smooth, rich chocolate dessert with a light airy texture.",
 "Cold Coffee":"Chilled coffee blended into a creamy refreshing drink.",
 "Mojito":"A refreshing mint and lime cooler."
};
function openFoodDetails(name){
 const modal=document.getElementById("foodDetailModal");if(!modal)return;
 const img=document.getElementById("detailImage");img.src=getDishImage(name);img.alt=name;
 document.getElementById("detailName").textContent=name;
 document.getElementById("detailDescription").textContent=foodDescriptions[name]||"A delicious M³ menu selection, prepared and presented with care.";
 document.getElementById("detailMeta").textContent=(isVeg(name)?"Vegetarian":"Non-vegetarian")+" • Chef's selection • Freshly served";
 document.getElementById("detailPrice").textContent="₹"+(menuPrices[name]||199);
 const btn=document.getElementById("detailAddButton");btn.onclick=()=>{addCart(name,btn);closeFoodDetails();};
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}
function closeFoodDetails(){const m=document.getElementById("foodDetailModal");if(m){m.classList.remove("open");m.setAttribute("aria-hidden","true");}}
function renderCombos(){
 const root=document.getElementById("comboGrid");if(!root)return;
 root.innerHTML=M3Combos.map((c,i)=>`<article class="combo-card"><span class="combo-ribbon">SPECIAL OFFER</span><h3>${m3Escape(c.name)}</h3><p>${m3Escape(c.description)}</p><p class="combo-items">${c.items.map(m3Escape).join(" + ")}</p><strong>₹${c.price}</strong><button onclick="addCombo(${i},this)">Add Combo</button></article>`).join("");
}
function addCombo(index,btn){
 const combo=M3Combos[index];if(!combo)return;
 const cartItems=m3Cart();
 combo.items.forEach(name=>{const found=cartItems.find(x=>x.name===name);if(found)found.qty++;else cartItems.push({name,price:menuPrices[name]||199,qty:1,image:getDishImage(name)});});
 const total=combo.items.reduce((n,name)=>n+(menuPrices[name]||199),0);
 cartItems.push({name:combo.name+" (Combo discount)",price:Math.max(0,combo.price-total),qty:1,image:getDishImage(combo.items[0]),isComboAdjustment:true});
 m3SaveCart(cartItems);if(btn){btn.textContent="Added ✓";setTimeout(()=>btn.textContent="Add Combo",1000);}
}
function m3SaveProfile(profile){m3Write("m3CustomerProfile",profile);}
function getProfile(){return m3Read("m3CustomerProfile",{name:"",phone:"",email:""});}
function saveProfileFromForm(){
 const name=document.getElementById("profileName")?.value.trim(),phone=document.getElementById("profilePhone")?.value.trim(),email=document.getElementById("profileEmail")?.value.trim();
 if(!name||!phone){alert("Please enter your name and phone number.");return;}
 if(!/^[0-9+\-\s]{8,15}$/.test(phone)){alert("Enter a valid phone number.");return;}
 m3SaveProfile({name,phone,email});renderProfile();alert("Your profile has been saved in this browser.");
}
function renderProfile(){
 const root=document.getElementById("profileContent");if(!root)return;
 const p=getProfile(),orders=m3Read("m3Orders",[]).filter(o=>o.customer===p.name),points=Number(m3Read("m3RewardPoints",0));
 root.innerHTML=`<section class="profile-form"><h2>Customer Details</h2><label>Full name</label><input id="profileName" value="${m3Escape(p.name)}" placeholder="Your name"><label>Phone number</label><input id="profilePhone" value="${m3Escape(p.phone)}" placeholder="Phone number"><label>Email (optional)</label><input id="profileEmail" type="email" value="${m3Escape(p.email)}" placeholder="Email address"><button onclick="saveProfileFromForm()">Save Profile</button></section><section class="reward-card"><p class="eyebrow">M³ MEMBER REWARDS</p><h2>${points} Points</h2><p>Earn 1 point for every ₹100 spent on completed demo orders.</p><p>Redeem 100 points for a ₹50 reward coupon.</p><button onclick="redeemReward()" ${points<100?'disabled':''}>Redeem 100 Points</button><p id="rewardMessage"></p></section><section class="profile-history"><h2>My Order History</h2>${orders.length?orders.map(o=>`<article><strong>${m3Escape(o.id)}</strong><span>${m3Escape(o.createdAt)}</span><p>${o.items.map(x=>m3Escape(x.name)+" × "+x.qty).join(", ")}</p><b>₹${o.total}</b></article>`).join(""):"<p>No orders found for this profile yet. Place an order using the same name to see it here.</p>"}</section>`;
}
function redeemReward(){
 let points=Number(m3Read("m3RewardPoints",0));if(points<100)return;
 points-=100;m3Write("m3RewardPoints",points);m3Write("m3RewardCoupon","M3REWARD50");
 const msg=document.getElementById("rewardMessage");if(msg)msg.textContent="Reward unlocked: use M3REWARD50 for ₹50 off your next demo order.";
 renderProfile();
}
const m3OriginalCreateOrder=createOrder;
createOrder=function(type,customer,details){
 const order=m3OriginalCreateOrder(type,customer,details);
 if(order){
  const p=getProfile();
  if(!p.name){m3SaveProfile({name:customer,phone:details.phone||"",email:""});}
  const earned=Math.floor(order.subtotal/100);
  m3Write("m3RewardPoints",Number(m3Read("m3RewardPoints",0))+earned);
 }
 return order;
};
const m3OriginalCartTotals=cartTotals;
cartTotals=function(){
 const t=m3OriginalCartTotals();
 if(localStorage.getItem("m3RewardCoupon")==="M3REWARD50"&&m3Cart().length){t.discount+=50;t.total=Math.max(0,t.total-50);}
 return t;
};
const m3OriginalApplyCoupon=applyCoupon;
applyCoupon=function(){
 const code=(document.getElementById("couponCode")?.value||"").trim().toUpperCase();
 if(code==="M3REWARD50"&&localStorage.getItem("m3RewardCoupon")==="M3REWARD50"){
  M3.coupon="";localStorage.removeItem("m3RewardCoupon");const m=document.getElementById("couponMessage");if(m)m.textContent="₹50 loyalty reward applied!";loadCart();return;
 }
 m3OriginalApplyCoupon();
};
document.addEventListener("DOMContentLoaded",()=>{
 renderCombos();
 if(document.getElementById("profileContent"))renderProfile();
});


// M³ homepage slogan rotation and subtle branded page-loading animation.
document.addEventListener("DOMContentLoaded",()=>{
 const slides=[...document.querySelectorAll(".m3-banner-slide")];
 const dots=[...document.querySelectorAll(".m3-banner-dots span")];
 if(slides.length>1){
  let current=0;
  window.setInterval(()=>{
   slides[current].classList.remove("active");if(dots[current])dots[current].classList.remove("active");
   current=(current+1)%slides.length;
   slides[current].classList.add("active");if(dots[current])dots[current].classList.add("active");
  },4200);
 }
});

(()=>{
 const showLoader=()=>{
  if(document.querySelector(".m3-loading-screen"))return;
  const loader=document.createElement("div");loader.className="m3-loading-screen";loader.innerHTML='<div class="m3-loading-mark">M³<span>LUXURY RESTAURANT</span></div>';
  document.body.appendChild(loader);
  const dismiss=()=>window.setTimeout(()=>loader.classList.add("hide"),320);
  if(document.readyState==="complete")dismiss();else window.addEventListener("load",dismiss,{once:true});
  window.setTimeout(()=>loader.classList.add("hide"),2200);
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",showLoader,{once:true});else showLoader();
})();


// =====================================================
// M³ CHECKOUT PAYMENT UPGRADE (FRONT-END DEMO)
// =====================================================
function updatePaymentFields(){
  const method=document.querySelector('input[name="paymentMethod"]:checked')?.value || "UPI";
  const upi=document.getElementById("upiFields");
  const card=document.getElementById("cardFields");
  const cod=document.getElementById("codFields");
  if(upi) upi.hidden=method!=="UPI";
  if(card) card.hidden=method!=="Card";
  if(cod) cod.hidden=method!=="Cash on Delivery";
}
function validateDemoPayment(){
  const method=document.querySelector('input[name="paymentMethod"]:checked')?.value || "UPI";
  if(method==="UPI"){
    const upi=document.getElementById("upiId")?.value.trim()||"";
    if(!/^[\w.-]{2,}@[A-Za-z]{2,}$/.test(upi)){
      alert("Please enter a valid UPI ID (example: name@bank).");
      return null;
    }
  }
  if(method==="Card"){
    const name=document.getElementById("cardName")?.value.trim()||"";
    const number=(document.getElementById("cardNumber")?.value||"").replace(/\s/g,"");
    const expiry=document.getElementById("cardExpiry")?.value.trim()||"";
    const cvv=document.getElementById("cardCvv")?.value.trim()||"";
    if(!name || !/^\d{16}$/.test(number) || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) || !/^\d{3,4}$/.test(cvv)){
      alert("Please enter valid demo card details: name, 16-digit number, MM/YY expiry and 3–4 digit CVV.");
      return null;
    }
    const [month,year]=expiry.split("/").map(Number);
    const now=new Date();
    const expiryDate=new Date(2000+year,month,0,23,59,59);
    if(expiryDate<now){alert("This card expiry date has passed.");return null;}
  }
  return method;
}
function placeOnlineOrder(){
  const name=document.getElementById("customerName")?.value.trim();
  const address=document.getElementById("location")?.value.trim();
  const phone=document.getElementById("phone")?.value.trim();
  if(!name||!address||!phone){alert("Please complete your name, delivery address and phone number.");return;}
  if(!/^[0-9+\-\s]{8,15}$/.test(phone)){alert("Enter a valid phone number.");return;}
  const payment=validateDemoPayment();
  if(!payment)return;
  const order=createOrder("Delivery",name,{address,phone,payment,paymentStatus:payment==="Cash on Delivery"?"Pay on delivery":"Demo selection only"});
  if(order)showOrderSuccess(order,"Your delivery order has been saved in this browser. Payment method: "+payment+". No real payment was processed.");
}
document.addEventListener("DOMContentLoaded",()=>{
  updatePaymentFields();
  const number=document.getElementById("cardNumber");
  if(number) number.addEventListener("input",()=>{number.value=number.value.replace(/\D/g,"").slice(0,16).replace(/(\d{4})(?=\d)/g,"$1 ");});
  const expiry=document.getElementById("cardExpiry");
  if(expiry) expiry.addEventListener("input",()=>{let v=expiry.value.replace(/\D/g,"").slice(0,4);if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);expiry.value=v;});
});


// =====================================================
// M³ PAYMENT DISPLAY CONFIGURATION
// Replace these demo values with the restaurant's verified
// UPI ID and payment phone number before publishing.
// =====================================================
const M3_PAYMENT_CONFIG = {
  upiId: "restaurant@upi",
  payeeName: "M3 Luxury Restaurant",
  phone: "+91 XXXXXXXXXX",
  razorpayKeyId: "" // Add Razorpay Key ID only after server-side integration.
};
function m3GetPayableAmount(){
  try { return Number(cartTotals().total || 0); } catch(e) {
    return Number(document.getElementById("totalAmount")?.textContent || 0);
  }
}
function refreshUpiPayment(){
  const amount=m3GetPayableAmount().toFixed(2);
  const upi=M3_PAYMENT_CONFIG.upiId;
  const name=M3_PAYMENT_CONFIG.payeeName;
  const amountEl=document.getElementById("upiAmount");
  const upiEl=document.getElementById("restaurantUpiText");
  const phoneEl=document.getElementById("restaurantPhoneText");
  if(amountEl)amountEl.textContent=amount;
  if(upiEl)upiEl.textContent=upi;
  if(phoneEl)phoneEl.textContent=M3_PAYMENT_CONFIG.phone;
  const uri="upi://pay?pa="+encodeURIComponent(upi)+"&pn="+encodeURIComponent(name)+"&am="+amount+"&cu=INR&tn="+encodeURIComponent("M3 Restaurant Order");
  const link=document.getElementById("upiPayLink");
  if(link)link.href=uri;
  const qr=document.getElementById("upiQr");
  if(qr){
    qr.innerHTML="";
    if(window.QRCode && upi && !upi.includes("XXXXXXXX")){
      new QRCode(qr,{text:uri,width:180,height:180,correctLevel:QRCode.CorrectLevel.M});
    }else{
      qr.innerHTML='<div class="qr-placeholder">Set your real UPI ID in script.js<br>to generate the payment QR</div>';
    }
  }
}
function markUpiPaymentSubmitted(){
  alert("UPI payment marked as submitted for this demo. The website cannot verify whether money was received. Confirm the transaction in the merchant bank/UPI app before accepting the order.");
  const note=document.getElementById("upiPaymentNote");
  if(note)note.textContent="Customer marked payment as completed. Merchant verification is still required.";
}
function startCardPayment(){
  if(!M3_PAYMENT_CONFIG.razorpayKeyId){
    alert("Secure card payments are not connected yet. Add a Razorpay Key ID and implement server-side order creation and signature verification before enabling real payments.");
    return;
  }
  alert("Razorpay Key ID is present, but real checkout also requires a secure backend order endpoint and signature verification. Do not collect card details directly on this page.");
}
function updatePaymentFields(){
  const method=document.querySelector('input[name="paymentMethod"]:checked')?.value || "UPI";
  const upi=document.getElementById("upiFields");
  const card=document.getElementById("cardFields");
  const cod=document.getElementById("codFields");
  if(upi)upi.hidden=method!=="UPI";
  if(card)card.hidden=method!=="Card";
  if(cod)cod.hidden=method!=="Cash on Delivery";
  if(method==="UPI")refreshUpiPayment();
}
function validateDemoPayment(){
  const method=document.querySelector('input[name="paymentMethod"]:checked')?.value || "UPI";
  if(method==="Card"){alert("Card payment is not connected. Choose UPI demo or Cash on Delivery, or configure a payment gateway.");return null;}
  if(method==="UPI"){
    const id=document.getElementById("upiId")?.value.trim()||"";
    if(id && !/^[\w.-]{2,}@[A-Za-z]{2,}$/.test(id)){alert("Please enter a valid UPI ID.");return null;}
    const confirmed=confirm("Have you completed the UPI payment? This demo cannot verify payment automatically. Continue only after checking the payment in your UPI app.");
    if(!confirmed)return null;
  }
  return method;
}
function placeOnlineOrder(){
  const name=document.getElementById("customerName")?.value.trim();
  const address=document.getElementById("location")?.value.trim();
  const phone=document.getElementById("phone")?.value.trim();
  if(!name||!address||!phone){alert("Please complete your name, delivery address and phone number.");return;}
  if(!/^[0-9+\-\s]{8,15}$/.test(phone)){alert("Enter a valid phone number.");return;}
  const payment=validateDemoPayment();
  if(!payment)return;
  const order=createOrder("Delivery",name,{address,phone,payment,paymentStatus:payment==="Cash on Delivery"?"Pay on delivery":"Customer-reported; merchant verification required"});
  if(order)showOrderSuccess(order,"Your delivery order has been saved. Payment method: "+payment+". "+(payment==="UPI"?"Please retain your UPI transaction reference; merchant verification is required.":""));
}
document.addEventListener("DOMContentLoaded",()=>{
  updatePaymentFields();
  const methodInputs=document.querySelectorAll('input[name="paymentMethod"]');
  methodInputs.forEach(el=>el.addEventListener("change",updatePaymentFields));
  refreshUpiPayment();
});


// =====================================================
// M³ CUSTOMER FEATURE UPGRADE: DISH REVIEWS + INVOICE
// Reviews and orders are stored locally for this frontend demo.
// =====================================================
function m3DishReviews(){return m3Read("m3DishReviews",[]);}
function dishReviewSummary(dish){
  const reviews=m3DishReviews().filter(r=>r.dish===dish);
  if(!reviews.length)return '<span class="review-empty">☆☆☆☆☆ · Be the first to review</span>';
  const avg=reviews.reduce((s,r)=>s+Number(r.rating||0),0)/reviews.length;
  return '<span class="review-stars">★ '+avg.toFixed(1)+'/5</span> <span class="review-count">('+reviews.length+' review'+(reviews.length===1?'':'s')+')</span>';
}
function writeDishReview(dish){
  const name=prompt("Your name for this review:");
  if(!name||!name.trim())return;
  const rating=Number(prompt("Rate "+dish+" from 1 to 5 stars:"));
  if(!Number.isInteger(rating)||rating<1||rating>5){alert("Please enter a rating from 1 to 5.");return;}
  const comment=prompt("Share a short review of "+dish+":")||"";
  const reviews=m3DishReviews();
  reviews.unshift({dish,name:name.trim(),rating,comment:comment.trim(),date:new Date().toLocaleDateString()});
  m3Write("m3DishReviews",reviews);
  alert("Thank you! Your review for "+dish+" has been saved.");
  renderMenuFilter();
}
function renderPublishedReviews(){
  const list=document.getElementById("reviewList");
  if(!list)return;
  const reviews=m3DishReviews().slice(0,12);
  const overall=m3Read("m3Feedback",[]);
  const all=[...reviews,...overall.map(r=>({...r,dish:r.dish||"Restaurant"}))].slice(0,20);
  list.innerHTML=all.length?all.map(r=>'<article class="published-review"><div class="review-top"><strong>'+m3Escape(r.dish||"Restaurant")+'</strong><span class="review-stars">'+("★".repeat(Number(r.rating)||0))+("☆".repeat(5-(Number(r.rating)||0)))+'</span></div><p>'+m3Escape(r.comment||r.message||"Customer rating")+'</p><small>By '+m3Escape(r.name)+' · '+m3Escape(r.date||"")+'</small></article>').join(""):'<p class="review-empty">No reviews yet. Be the first to share your experience!</p>';
}
function populateReviewDish(){
  const select=document.getElementById("reviewDish");
  if(!select||typeof menuData==="undefined")return;
  const dishes=[...new Set(Object.values(menuData).flat())].sort((a,b)=>a.localeCompare(b));
  select.innerHTML='<option value="">Overall restaurant experience</option>'+dishes.map(d=>'<option value="'+m3Escape(d)+'">'+m3Escape(d)+'</option>').join("");
}
function submitFeedback(){
  const name=document.getElementById("feedName")?.value.trim();
  const message=document.getElementById("feedMessage")?.value.trim();
  const dish=document.getElementById("reviewDish")?.value||"";
  if(!name||!message||!M3.rating){alert("Please enter your name, feedback and rating.");return;}
  if(dish){
    const reviews=m3DishReviews();
    reviews.unshift({dish,name,message,comment:message,rating:M3.rating,date:new Date().toLocaleDateString()});
    m3Write("m3DishReviews",reviews);
  }else{
    const feedback=m3Read("m3Feedback",[]);
    feedback.unshift({name,message,rating:M3.rating,date:new Date().toLocaleDateString()});
    m3Write("m3Feedback",feedback);
  }
  alert("Thank you! Your review has been saved.");
  document.getElementById("feedName").value="";
  document.getElementById("feedMessage").value="";
  if(document.getElementById("reviewDish"))document.getElementById("reviewDish").value="";
  rate(0);renderPublishedReviews();
}
function downloadInvoice(orderId){
  const order=m3Read("m3Orders",[]).find(o=>o.id===orderId);
  if(!order){alert("Invoice details could not be found in this browser.");return;}
  const rows=order.items.map(x=>'<tr><td>'+m3Escape(x.name)+'</td><td>'+Number(x.qty||1)+'</td><td>₹'+Number(x.price||0).toFixed(2)+'</td><td>₹'+(Number(x.price||0)*Number(x.qty||1)).toFixed(2)+'</td></tr>').join("");
  const details=order.details||{};
  const w=window.open("","_blank","width=850,height=900");
  if(!w){alert("Please allow pop-ups to print or save your invoice.");return;}
  w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>'+m3Escape(order.id)+' Invoice</title><style>body{font:15px Arial;color:#222;padding:38px;max-width:850px;margin:auto}h1{color:#98751e;margin-bottom:4px}.muted{color:#666}table{width:100%;border-collapse:collapse;margin:25px 0}th,td{padding:12px;border-bottom:1px solid #ddd;text-align:left}.totals{margin-left:auto;width:280px}.totals p{display:flex;justify-content:space-between}.grand{font-size:21px;font-weight:bold;color:#8a6818;border-top:2px solid #98751e;padding-top:12px}@media print{button{display:none}}</style></head><body><h1>M³ LUXURY RESTAURANT</h1><p class="muted">Thank you for choosing M³</p><h2>Order Invoice</h2><p><b>Invoice / Order ID:</b> '+m3Escape(order.id)+'<br><b>Date:</b> '+m3Escape(order.createdAt)+'<br><b>Customer:</b> '+m3Escape(order.customer)+'<br><b>Order type:</b> '+m3Escape(order.type)+'</p><p><b>Delivery address:</b> '+m3Escape(details.address||"Restaurant table booking / dine-in")+'<br><b>Phone:</b> '+m3Escape(details.phone||"Not provided")+'<br><b>Payment method:</b> '+m3Escape(details.payment||"Pay at restaurant")+'<br><b>Payment status:</b> '+m3Escape(details.paymentStatus||"Not recorded / verify with merchant")+'</p><table><thead><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>'+rows+'</tbody></table><div class="totals"><p><span>Subtotal</span><b>₹'+Number(order.subtotal||0).toFixed(2)+'</b></p><p><span>Discount</span><b>− ₹'+Number(order.discount||0).toFixed(2)+'</b></p><p><span>GST</span><b>₹'+Number(order.gst||0).toFixed(2)+'</b></p><p><span>Delivery</span><b>₹'+Number(order.delivery||0).toFixed(2)+'</b></p><p class="grand"><span>Total</span><b>₹'+Number(order.total||0).toFixed(2)+'</b></p></div><p class="muted">This invoice is generated by the M³ website demo. Payment confirmation is subject to merchant verification.</p><button onclick="window.print()">Print / Save as PDF</button></body></html>');
  w.document.close();
}
document.addEventListener("DOMContentLoaded",()=>{populateReviewDish();renderPublishedReviews();});
