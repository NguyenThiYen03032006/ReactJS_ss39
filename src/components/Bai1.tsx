import axios from 'axios';
import { useState, type ChangeEvent } from 'react'

export default function Bai1() {
    const [file,setFile]= useState<File|null>(null)
    const [img,setImg]= useState('') // luu link img sau khoi tao

    function handleChange(e:ChangeEvent<HTMLInputElement>){
        if(e.target.files && e.target.files[0]){
            setFile(e.target.files[0])
        }
    }

async function handleClick(){
    if(!file){
        console.log('Vui long chon file');
        return
    }

    const data= new FormData()
    data.append('file',file);
    data.append('upload_preset','demo_01')

    try{
        const res= await axios.post( "https://api.cloudinary.com/v1_1/dtzbq5t0k/image/upload",data)
        setImg(res.data.secure_url)
    }catch(err){
        console.log(err)
    }
}
  return (
    <div>
      <input type="file" onChange={handleChange}/>
      <button onClick={handleClick}>UpLoad</button>
      {img && <img src={img} style={{width: 300}}/>}
    </div>
  )
}
