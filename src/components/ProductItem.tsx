import React from 'react'
import { useDispatch } from 'react-redux';
import {type AppDispatch } from '../redux/store';
import { deleteItem } from '../redux/productSilce';
interface Props {
    id: string
  img: string;
  name: string;
  price: number;
  description: string;
}
export default function ProductItem({id, img, name, price, description }: Props) {
    const dispatch= useDispatch<AppDispatch>()
  return (
    <div>
      <img src={img} alt={name} style={{width:200}}/>
      <p>{name} - {price}đ</p>
      <p>Mô tả: {description}</p>
      <button onClick={()=>{dispatch(deleteItem(id))}}>Xoá</button>
    </div>
  );
}
