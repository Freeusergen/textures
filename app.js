const MOJANG =
"https://raw.githubusercontent.com/Mojang/bedrock-samples/main/resource_pack/";



let textures=[];

let filtered=[];


let current=null;



const canvas =
document.getElementById("canvas");


const ctx =
canvas.getContext("2d");





// Load texture database

fetch("textures.json")

.then(r=>r.json())

.then(data=>{


textures=data;


filtered=textures;


renderLibrary();


});







function renderLibrary(){


const box =
document.getElementById("library");


box.innerHTML="";



filtered
.slice(0,500)
.forEach(texture=>{


let div =
document.createElement("div");



div.className="texture";



let url =
MOJANG + texture.path;



div.innerHTML=`

<img src="${url}"
loading="lazy">

<p>
${texture.name}
</p>

`;



div.onclick=()=>{

loadTexture(url,texture.name);

};



box.appendChild(div);


});


}








function searchTextures(value){


value=value.toLowerCase();


filtered =
textures.filter(t=>


t.name
.toLowerCase()
.includes(value)

);



renderLibrary();


}








function filterCategory(cat){



if(cat==="all"){

filtered=textures;

}

else{


filtered =
textures.filter(t=>

t.path.includes(
"/"+cat+"/"
)

);


}



renderLibrary();


}









function loadTexture(url,name){


current=url;


document
.getElementById("selected")
.innerText=name;



let img=new Image();


img.crossOrigin="anonymous";


img.src=url;



img.onload=()=>{


ctx.clearRect(
0,
0,
256,
256
);


ctx.drawImage(
img,
0,
0,
256,
256
);


};


}