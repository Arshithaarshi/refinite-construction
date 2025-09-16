const wrapper=document.querySelector('.wrapper');
const loginLink=document.querySelector('.login-link');
const registerlink=document.querySelector('.register-link');
const btnpopup=document.querySelector('.btnLogin-popup');

registerlink.addEventListener('click',()=>{
    wrapper.classList.add('active');
})

loginLink,addEventListener('click',()=>{
    wrapper.classList.remove('active');
})

btnpopup,addEventListener('click',()=>{
    wrapper.classList.add('active-popup');
})