import axios from 'axios';
import { useState, type ChangeEvent } from 'react'

export default function Bai2() {
    const [file, setFile]= useState<File|null>(null)
    const [imgs,setImgs]= useState<string[]>([])

    function handleChange(e:ChangeEvent<HTMLInputElement>){
        if(e.target.files && e.target.files[0]){
            setFile(e.target.files[0])
        }
    }

    async function handleClick(){
        if(!file){
            console.log("Vui long chon file");
            return
        }

        const data =new FormData()
        data.append('file',file)
        data.append('upload_preset',"demo_01")

        try{
            const res= await axios.post("https://api.cloudinary.com/v1_1/dtzbq5t0k/image/upload",data)
            setImgs((prev)=>[...prev,res.data.secure_url])
        }catch(err){
            return(err)
        }
    }
  return (
    <div>
      <input onChange={handleChange} type="file" />
      <button onClick={handleClick}>Upload</button>
      {imgs && imgs.map((img)=>{
        return(
            <img src={img} style={{width:200}}/>
        )
      })}
    </div>
  )
}
