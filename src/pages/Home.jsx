import {useState} from "react";
import PasteCard from "../components/PasteCard";


function Home(){


const [title,setTitle]=useState("");

const [content,setContent]=useState("");


const [pastes,setPastes]=useState(
JSON.parse(localStorage.getItem("pastes")) || []
);


const [search,setSearch]=useState("");



function savePaste(){


if(!title || !content)
return;


let newPaste={

id:Date.now(),

title,

content,

createdAt:new Date()
.toLocaleString()

};



let updated=[
...pastes,
newPaste
];


setPastes(updated);


localStorage.setItem(
"pastes",
JSON.stringify(updated)
);



setTitle("");

setContent("");

}





function deletePaste(id){


let updated =
pastes.filter(
(p)=>p.id!==id
);


setPastes(updated);


localStorage.setItem(
"pastes",
JSON.stringify(updated)
);


}




let filtered =
pastes.filter(
(p)=>
p.title
.toLowerCase()
.includes(
search.toLowerCase()
)

);



return(

<div className="container">


<h1>
Create Paste
</h1>


<input

placeholder="Enter title"

value={title}

onChange={
(e)=>setTitle(e.target.value)
}

/>



<textarea

placeholder="Write code or notes"

value={content}

onChange={
(e)=>setContent(e.target.value)
}

></textarea>



<button
onClick={savePaste}
>
Save Paste
</button>




<hr/>


<input

placeholder="Search..."

onChange={
(e)=>setSearch(e.target.value)
}

/>



{

filtered.map(
(paste)=>(

<PasteCard

key={paste.id}

paste={paste}

deletePaste={deletePaste}

/>

)

)

}



</div>

)

}



export default Home;