
let name = document.querySelector('.name');
let price = document.querySelector('.price');
let img = document.querySelector('.img');
let btn = document.querySelector('#create-card');
let form = document.querySelector('.form');
let editindex = null;

btn.addEventListener('click', () => {
  form.classList.toggle('hidden');
  console.log(form.className);
})
let title = document.getElementById('title');
let priceInput = document.getElementById('price');
let imageInput = document.getElementById('image');
let submitBtn = document.getElementById('submit-btn');
let main = document.querySelector('.main');
let arr = JSON.parse(localStorage.getItem('arr')) || [];

submitBtn.addEventListener('click', (e) => {
  e.preventDefault();
  let titleValue = title.value;
  let priceValue = priceInput.value;
  let imageValue = imageInput.value;
  let obj = {
    title: titleValue,
    price: priceValue,
    image: imageValue
  };
  if (editindex !== null) {
    arr[editindex] = obj;
    editindex = null;
  } else {
    arr.push(obj);
  }
  localStorage.setItem('arr', JSON.stringify(arr));

  main.innerHTML += ui(obj);
  form.classList.add('hidden');
  title.value = '';
  priceInput.value = '';
  imageInput.value = '';
  
})

let ui = function(obj){
 return `<div class="card">
            <img class = "img" src = "${obj.image}" alt="image">
            <h2 class = "name">${obj.title}</h2>
            <p class = "price">${obj.price}</p>
            <div class="buttons">
                
                <button class="delete-btn">delete</button>
                <button class="update-btn">update</button>
          </div>  </div>`
}
 arr.forEach((item) => {
  main.innerHTML += ui(item);
});
console.log(localStorage);
main.addEventListener('click',(e)=>{

    if(e.target.classList.contains('delete-btn')){

        let card = e.target.closest('.card');

        let cards = [...document.querySelectorAll('.card')];

        let index = cards.indexOf(card);

        arr.splice(index,1);

        localStorage.setItem('arr',JSON.stringify(arr));

        card.remove();
    }


    if(e.target.classList.contains('update-btn')){

        let card = e.target.closest('.card');

        let cards = [...document.querySelectorAll('.card')];

        let index = cards.indexOf(card);

        title.value = arr[index].title;
        priceInput.value = arr[index].price;
        imageInput.value = arr[index].image;

        editindex = index;
        

        form.classList.remove('hidden');
    }

});