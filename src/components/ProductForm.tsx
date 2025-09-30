import React, { useState } from "react";
import { type ChangeEvent } from "react";
import axios from "axios";
import ProductItem from "./ProductItem";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../redux/store";
import { addItem, type Item } from "../redux/productSilce";

export default function ProductForm() {
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [des, setDes] = useState("");

  const list = useSelector((state: RootState) => state.product);
  const dispatch = useDispatch<AppDispatch>();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      console.log("Vui lòng chọn file!");
      return;
    }

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "demo_01");

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dtzbq5t0k/image/upload",
        data
      );

      const imageUrl = res.data.secure_url;

      const newItem: Item = {
        id: Date.now().toString(),
        name: name,
        price: price,
        description: des,
        imgUrl: imageUrl,
      };

      dispatch(addItem(newItem));

      // Reset form
      setFile(null);
      setName("");
      setPrice(0);
      setDes("");
    } catch (err) {
      console.error("Lỗi upload ảnh:", err);
    }
  };

  return (
    <div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-e">
          <label htmlFor="name">Tên sản phẩm</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            name="name"
            placeholder="Nhập tên sản phẩm"
          />
        </div>
        <div className="form-e">
          <label htmlFor="price">Giá</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            name="price"
            placeholder="Nhập giá sản phẩm"
          />
        </div>
        <div className="form-e">
          <p>Mô tả</p>
          <textarea
            value={des}
            onChange={(e) => setDes(e.target.value)}
            placeholder="Nhập mô tả sản phẩm"
          />
        </div>
        <div className="form-e">
          <p>Ảnh sản phẩm</p>
          <label className="upload-box">
            <input type="file" hidden onChange={handleChange} />
            <span className="plus">+</span>
            <span className="upload-text">Upload</span>
          </label>
        </div>
        <button type="submit" className="btn-add">
          Thêm sản phẩm
        </button>
      </form>

      {/* Hiển thị danh sách sản phẩm từ Redux */}
      {list.length > 0 && (
        <div className="preview">
          <h3>Sản phẩm đã thêm:</h3>
          {list.map((item) => (
            <ProductItem
              key={item.id}
              id={item.id}
              img={item.imgUrl}
              name={item.name}
              price={item.price}
              description={item.description}
            />
          ))}
        </div>
      )}
    </div>
  );
}
