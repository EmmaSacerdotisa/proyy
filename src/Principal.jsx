import "./estolos.css"
function Principal(props){
    return(
        <div className="padre">
            <h1>{props.tit}</h1>
            <h2>Hola {props.nom}</h2>
        </div>
    );
}
export default Principal