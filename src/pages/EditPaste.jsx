import {useState} from "react";
import {useParams,useNavigate} from "react-router-dom";


function EditPaste(){


let {id}=useParams();

let navigate=useNavigate();



let pastes =
JSON.parse(
localStorage.getItem("pastes")
)||[];



let paste =
pastes.find(
(p)=>p.id==id
);



const [title,setTitle]=
useState(paste.title);


const [content,setContent]=
useState(paste.content);




function update(){


let updated =
pastes.map(
(p)=>

p.id==id
?
{
...p,
title,
content
}
:
p

);



localStorage.setItem(
"pastes",
JSON.stringify(updated)
);



navigate("/");


}




return(

<div className="container">


<h1>
Edit Paste
</h1>



<input

value={title}

onChange={
(e)=>setTitle(e.target.value)
}

/>




<textarea

value={content}

onChange={
(e)=>setContent(e.target.value)
}

></textarea>



<button onClick={update}>
Update
</button>



</div>

)

}


export default EditPaste;