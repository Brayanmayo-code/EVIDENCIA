import ComponenteTres from './ComponenteTres'

function ComponenteDos() {
  return (
    <div className="componente-dos">
      <div className="tarjeta-maqueta">
        <ComponenteTres titulo="TÍTULO" />
        <ComponenteTres titulo="TÍTULO" />
        <ComponenteTres titulo="TÍTULO" />
        <ComponenteTres titulo="TÍTULO" />
      </div>
      <div className="dos-footer">COMPONENTE DOS</div>
    </div>
  )
}

export default ComponenteDos
