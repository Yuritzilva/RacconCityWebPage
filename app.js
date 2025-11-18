/*Intersection observer */

const observer = new IntersectionObserver((entries)=>
//constructor crea el objeto, intersection observer es una clase que llama una funcion en el constructor
{
    //absorve multiples entradas al mismo tiempo, se ejecuta cada que la visibilidad del objeto cambia
    entries.forEach((entry)=>
    {
        console.log(entry);
        if(entry.isIntersecting)//si el objeto (div) esta en contacto
        {
                entry.target.classList.add('show');//si intersecta se le agrega la clase show y se muestra
        }
        else
        {
            entry.target.classList.remove('show');//si no intersecta se le quita la clase show y ya no se muestra
        }
    })
});


const hiddenElements = document.querySelectorAll('.hidden'); 
/*tomar todos los elementos del documento con la clase hidden */
hiddenElements.forEach((el)=> observer.observe(el));//por cada elemento de el constructor hidden observa cada elemento


/*Swiper*/
var swiper = new Swiper(".mySwiper", /**Nuevo objeto de la clase swiper que hace referencia a los elementos bajo la clase mySwiper/ */
{
    effect:"coverflow",
    grabCursor:true, /*Que el cursor cambie a la manira*/
    centeredSlides: true, /*Centrar*/
    slidesPerView: "auto",
    loop:true, /*Ciclo infinuto*/
    coverflowEffect: /*efectos*/
    {
        depth:500, /*Profundidad*/
        modifer: 1,
        slidesShadows: true,
        rotate: 0,
        strech: 0
    }
})

//hide show on click
var div = getDocumentbyId('RPD');
var display = 0;
function hideShow()
{
    if(display ==1)
    {
        div.style.display='block';
        display = 0;
    }
    else
    {
        div.style.display='none';
        display=1;
    }
}