'use strict';
const input=document.querySelector('#reader-search'),pages=[...document.querySelectorAll('.reader-page')],count=document.querySelector('#reader-count'),empty=document.querySelector('#reader-empty');
const texts=pages.map(p=>p.textContent.toLocaleLowerCase());
function render(){const q=input.value.trim().toLocaleLowerCase();let visible=0;pages.forEach((p,i)=>{p.hidden=!!q&&!texts[i].includes(q);if(!p.hidden)visible++});count.textContent=visible+' of '+pages.length+' source pages'+(q?' match':'');empty.hidden=visible!==0}
input.addEventListener('input',render);document.querySelector('#reader-clear').addEventListener('click',()=>{input.value='';render();input.focus()});document.querySelectorAll('.reader-nav a').forEach(a=>a.addEventListener('click',()=>{input.value='';render()}));window.addEventListener('hashchange',()=>{const target=document.getElementById(location.hash.slice(1));if(target?.hidden){input.value='';render();target.scrollIntoView()}});
