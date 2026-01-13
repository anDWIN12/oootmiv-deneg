
/*****************************
 * 
 *  SMOOTH SCROLL TO ANCHOR
 * 
 */

document.querySelectorAll('a[href^="#"').forEach(link => {

    link.addEventListener('click', function(e) {
        e.preventDefault()

        let href = this.getAttribute('href').substring(1)

        const scrollTarget = document.getElementById(href)

        const topOffset = document.querySelector('header').offsetHeight
        // const topOffset = 0; // нужен отступ сверху 
        const elementPosition = scrollTarget.getBoundingClientRect().top
        const offsetPosition = elementPosition - topOffset;

        window.scrollBy({
            top: offsetPosition,
            behavior: 'smooth'
        })
    })
})




/*****************************
 *  IMAGE SLIDER
 * ****************************/

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}


/************************************************
***************** FORM PARSING ******************
*************************************************/
const form = document.querySelector("form")
const phone_field = document.getElementById("phone")
const name_field = document.getElementById("name")
const button = document.getElementById("send")
button.onclick=parseForm



function parseForm(event){
    event.preventDefault()
    let numbers = ['1','2','3','4','5','6','7','8','9','0']
    let unparsed_phone = phone_field.value
    let phone=""
    for (let i = 0; i < unparsed_phone.length; i++){
      if (numbers.indexOf(unparsed_phone[i]) !=-1){
        phone=phone+unparsed_phone[i]
      }
    }
    let name = ""
    if (name_field.value){
      name = name_field.value.trim()[0].toUpperCase() + name_field.value.trim().slice(1).toLowerCase()
    }
    checkData(name, phone)
}
function checkData(name, phone){
    if (!name && !phone){
      Toastify({
      text: "Заполните форму",
            duration: 3000,
            position: "center",
            close: true,
            style: {
              background: "#ff0000",
              boxShadow: "0 3px 6px -1px rgba(0, 0, 0, .12), 0 10px 36px -4px rgba(255, 00, 00, .3)"
            }
          }).showToast();
    }
    else if (name.length<2){
        Toastify({
            text: "Введите имя",
            duration: 3000,
            position: "center",
            close: true,
            style: {
              background: "#ff0000",
              boxShadow: "0 3px 6px -1px rgba(0, 0, 0, .12), 0 10px 36px -4px rgba(255, 00, 00, .3)"
            }
        }).showToast();
      } 
      else if (phone.length!=10){
        Toastify({
            text: "Введите корректный номер телефона",
            duration: 3000,
            position: "center",
            close: true,
            style: {
              background: "#ff0000",
              boxShadow: "0 3px 6px -1px rgba(0, 0, 0, .12), 0 10px 36px -4px rgba(255, 00, 00, .3)"
            }
        }).showToast();
      }
      else {
        Toastify({
            text: "Ваша заявка отправлена!",
            duration: 3000,
            position: "center",
            close: true,
            style: {
              background: "#444444",
              boxShadow: "0 3px 6px -1px rgba(0, 0, 0, .12), 0 10px 36px -4px rgba(68, 68, 68, .3)"
            }
        }).showToast();
      }
    } 




///  MOBILE LAYOUT MENU BUTTON  ///
const menu_button = document.getElementById("menuButton")
const mobile_menu = document.getElementById("mobileMenu")
menu_button.onclick = toggleMobileMenu
function toggleMobileMenu(){
  if (mobile_menu.style.display==="flex"){
    mobile_menu.style.display="none"
  }
  else{
    mobile_menu.style.display="flex"
  }
}