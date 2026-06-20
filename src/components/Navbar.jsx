import {Link} from "react-router-dom";
import {FaCode} from "react-icons/fa";


function Navbar(){

return(

<nav>

<h2>
<FaCode/> PASTE
</h2>


<Link to="/">
Home
</Link>


</nav>

)

}

export default Navbar;