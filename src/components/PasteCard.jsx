import {Link} from "react-router-dom";


function PasteCard({paste,deletePaste}){


function downloadPaste(){


const file = new Blob(
[
paste.content
],
{
type:"text/plain"
}
);



const url =
URL.createObjectURL(file);



const link =
document.createElement("a");



link.href=url;



link.download =
`${paste.title}.txt`;



link.click();



URL.revokeObjectURL(url);

}



return(

<div className="card">


<h2>
{paste.title}
</h2>



<p>

{paste.content.substring(0,100)}

</p>



<small>
{paste.createdAt}
</small>



<div>


<Link to={`/view/${paste.id}`}>

<button>
👁 View
</button>

</Link>



<Link to={`/edit/${paste.id}`}>

<button>
✏️ Edit
</button>

</Link>




<button
onClick={downloadPaste}
>
⬇ Download
</button>





<button

onClick={
()=>deletePaste(paste.id)
}

>

🗑 Delete

</button>



</div>



</div>

)

}


export default PasteCard;