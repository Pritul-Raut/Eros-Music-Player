//alert("Welcome to Eros")
//intialise music variablea
let songindex=0
let audioElement=new Audio('songs/1.mp3');
let masterplay=document.getElementById('masterplay');
let myprogressbar=document.getElementById('myProgressBar');
let gif=document.getElementById('gif');
let songitems=Array.from(document.getElementsByClassName('songitem'));
let mastersongname=document.getElementById('mastersongname')

let songs =[
    {songname:"Song 1 ",filepath:"songs/1.mp3",coverpath:"covers/1.jpg"},
    {songname:"Song 2 ",filepath:"songs/2.mp3",coverpath:"covers/2.jpg"},
    {songname:"Song 3 ",filepath:"songs/3.mp3",coverpath:"covers/3.jpg"},
    {songname:"Song 4 ",filepath:"songs/4.mp3",coverpath:"covers/4.jpg"},
    {songname:"Song 5 ",filepath:"songs/5.mp3",coverpath:"covers/5.jpg"},
    {songname:"Song 6 ",filepath:"songs/6.mp3",coverpath:"covers/6.jpg"},
    {songname:"Song 7 ",filepath:"songs/7.mp3",coverpath:"covers/7.jpg"},
    {songname:"Song 8 ",filepath:"songs/8.mp3",coverpath:"covers/8.jpg"},
    {songname:"Song 9 ",filepath:"songs/9.mp3",coverpath:"covers/9.jpg"},
    {songname:"Song 10 ",filepath:"songs/10.mp3",coverpath:"covers/10.jpg"}
]


songitems.forEach((element,i)=>{
  element.getElementsByTagName("img")[0].src=songs[i].coverpath;
  element.getElementsByClassName("songname")[0].innerText=songs[i].songname;
    
   
})
//audioElement.play();
//Handling music events of play/pause 
masterplay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-circle-pause');
        gif.style.opacity=1;
    }
    else {
        audioElement.pause();
        masterplay.classList.remove('fa-circle-pause');
        masterplay.classList.add('fa-circle-play');
        gif.style.opacity=0;
        
    }
})


//listen to events
audioElement.addEventListener('timeupdate',()=>{
    //update seekbar
    progress=parseInt((audioElement.currentTime/audioElement.duration)*100)
    myprogressbar.value=progress;

})

myprogressbar.addEventListener('change',()=>{
    audioElement.currentTime=myprogressbar.value * audioElement.duration/100 ;
})

const makeAllplays=()=>{
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
        element.classList.remove('fa-circle-pause')  
        element.classList.add('fa-circle-play')
            })
    }
Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        makeAllplays();      
        songindex=parseInt(e.target.id);
        
        e.target.classList.remove('fa-circle-play')
        e.target.classList.add('fa-circle-pause')
        audioElement.src=`songs/${songindex}.mp3`;
        audioElement.currentTime=0;
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-circle-pause');
        gif.style.opacity=1;
        mastersongname.innerText=songs[songindex-1].songname;
    })
})

document.getElementById('next').addEventListener('click',()=>{
    if(songindex>=9){
        songindex=0;
    }
    else{
    songindex+=1;}
    audioElement.src=`songs/${songindex}.mp3`;
    audioElement.currentTime=0;
    audioElement.play();
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
    makeAllplays();
    mastersongname.innerText=songs[songindex].songname;
})

document.getElementById('previous').addEventListener('click',()=>{
    if(songindex<=0){
        songindex=9;
    }
    else{
    songindex-=1;}
    audioElement.src=`songs/${songindex}.mp3`;
    audioElement.currentTime=0;
    audioElement.play();
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
    makeAllplays();
    mastersongname.innerText=songs[songindex].songname;
})
