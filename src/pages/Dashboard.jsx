import {getPastes} from "../utils/storage";


function Dashboard(){


const pastes = getPastes();


return(

<div className="container">


<h1>
Dashboard
</h1>


<div className="card">

<h2>
Total Pastes
</h2>

<h1>
{pastes.length}
</h1>

</div>



<div className="card">

<h2>
⭐ Favorites
</h2>

<h1>

{
pastes.filter(
(p)=>p.favorite
).length
}

</h1>

</div>




<div className="card">

<h2>
📌 Pinned
</h2>


<h1>

{
pastes.filter(
(p)=>p.pinned
).length
}

</h1>


</div>


</div>

)

}


export default Dashboard;