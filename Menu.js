let allMenuItems = [];



fetch("Menu.json")

.then(response => response.json())

.then(data => {


allMenuItems = data;


displayMenu(allMenuItems);


})

.catch(error=>{

console.log(error);

});





function displayMenu(items){


let menuContainer =
document.getElementById("menuContainer");



menuContainer.innerHTML="";



items.forEach(item=>{


menuContainer.innerHTML += `


<div class="food">


<img src="${item.image}" 
alt="${item.name}">


<h2>
${item.name}
</h2>


<p>
Category: ${item.category}
</p>


<p>
Price: Rs. ${item.price}
</p>



<a href="booking.html">

<button>
Reserve Table
</button>

</a>



</div>


`;


});


}




function filterMenu(category){



if(category=="All"){


displayMenu(allMenuItems);


}


else{


let filtered =
allMenuItems.filter(item=>item.category==category);



displayMenu(filtered);


}



}