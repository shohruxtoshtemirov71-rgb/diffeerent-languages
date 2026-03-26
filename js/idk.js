const counters=document.querySelectorAll('[data-target]');

counters.forEach(c=>{
  const update=()=>{
    const target=+c.getAttribute('data-target');
    const current=+c.innerText;
    const inc=target/200;

    if(current<target){
      c.innerText=Math.ceil(current+inc);
      setTimeout(update,10);
    }else{
      c.innerText=target;
    }
  };
  update();
});