import {useParams} from "react-router-dom";


function ViewPaste(){


let {id}=useParams();



let pastes =
JSON.parse(
localStorage.getItem("pastes")
) || [];



let paste =
pastes.find(
(p)=>p.id==id
);



function copy(){

navigator.clipboard
.writeText(paste.content);


alert("Copied!");

}



return(

<div className="container">


<h1>
{paste.title}
</h1>


<pre>

{paste.content}

</pre>



<button onClick={copy}>
Copy
</button>



</div>

)

}


export default ViewPaste;