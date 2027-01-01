document.body.addEventListener("click",(event)=>
{
   
    const x=event.clientX;
    const y=event.clientY;
    const circle= document.createElement('div');
    circle.className='circle';
    circle.textContent='hi';
    
    document.body.appendChild(circle);

    

}
)