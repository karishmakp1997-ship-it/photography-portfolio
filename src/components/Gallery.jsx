import { useState } from "react";
import PhotoCard from "./PhotoCard";

const photos = [
 {title:"Wedding Shoot",category:"Wedding",img:"https://images.unsplash.com/photo-1511285560929-80b456fea0bc"},
 {title:"Nature Travel",category:"Travel",img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"},
 {title:"Portrait Session",category:"Portrait",img:"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"},
 {title:"Birthday Event",category:"Events",img:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3"},
 {title:"Friends Party",category:"Events",img:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30"},
 {title:"Reception Shoot",category:"Wedding",img:"https://images.unsplash.com/photo-1522673607200-164d1b6ce486"}
];

export default function Gallery(){

 const [filter,setFilter]=useState("All");
 const [selected,setSelected]=useState(null);

 const filtered =
  filter==="All" ? photos :
  photos.filter(p=>p.category===filter);

 return(
  <div className="gallery" id="gallery">
    <h2>My Photography</h2>

    <div className="filters">
      {["All","Wedding","Travel","Portrait","Events"].map(f=>(
        <button key={f} onClick={()=>setFilter(f)}>{f}</button>
      ))}
    </div>

    <div className="grid">
      {filtered.map((p,i)=>(
        <PhotoCard key={i} data={p} open={()=>setSelected(p.img)}/>
      ))}
    </div>

    {selected && (
      <div className="photoModal" onClick={()=>setSelected(null)}>
        <img src={selected}/>
      </div>
    )}

  </div>
 )
}
