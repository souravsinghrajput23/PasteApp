export const getPastes = ()=>{

return JSON.parse(
localStorage.getItem("pastes")
) || []

}



export const savePastes=(data)=>{

localStorage.setItem(
"pastes",
JSON.stringify(data)
)

}