const s1Button = document.querySelector('.s1-button-js');

s1Button.addEventListener('click',()=>{
    if(s1Button.classList.contains('s1d')){
        s1Button.classList.remove('s1d');
        s1Button.textContent = '押せ';
    }else{
        s1Button.classList.add('s1d');
        s1Button.textContent = '7';
    }
});
const s2Button = document.querySelector('.s2-button-js');

s2Button.addEventListener('click',()=>{
    if(s2Button.classList.contains('s2d')){
        s2Button.classList.remove('s2d');
        s2Button.textContent = '押せ';
    }else{
        s2Button.classList.add('s2d');
        s2Button.textContent = '7';
    }
});
const s3Button = document.querySelector('.s3-button-js');

s3Button.addEventListener('click',()=>{
    if(s3Button.classList.contains('s3d')){
        s3Button.classList.remove('s3d');
        s3Button.textContent = '押せ';
    }else{
        s3Button.classList.add('s3d');
        s3Button.textContent = '7';
    }
});

const favButton = document.querySelector('.fav-button-js');

favButton.addEventListener('click',()=>{
    if(favButton.classList.contains('faved')){
        favButton.classList.remove('faved');
        favButton.textContent = '☆ お気に入り';
    }else{
        favButton.classList.add('faved');
        favButton.textContent = '★ お気に入り済み';
    }
});