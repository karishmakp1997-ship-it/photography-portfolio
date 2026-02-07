export default function PhotoCard({data,open}){
  return(
    <div
      className="photoCard"
      onClick={open}
      style={{backgroundImage:`url(${data.img})`}}
    >
      <div className="photoOverlay">
        <h3>{data.title}</h3>
      </div>
    </div>
  )
}
