import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";


import Home from "./pages/Home";
import ViewPaste from "./pages/ViewPaste";
import EditPaste from "./pages/EditPaste";
import Dashboard from "./pages/Dashboard";

import Navbar from "./components/Navbar";


function App(){

return(

<BrowserRouter>


<Navbar/>


<Routes>


<Route
path="/"
element={<Home/>}
/>


<Route
path="/view/:id"
element={<ViewPaste/>}
/>


<Route
path="/edit/:id"
element={<EditPaste/>}
/>


<Route
path="/dashboard"
element={<Dashboard/>}
/>


</Routes>


</BrowserRouter>

)

}


export default App;