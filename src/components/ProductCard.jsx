import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/productsSlice";

function ProductCard({product}) {
const {image, title, description, price, id} = product;

const dispatch = useDispatch()
const addCart = ()=> {
  dispatch(addToCart({...product}))
}
console.log(value)
  return (
    
      <li className="card bg-accent-content shadow-sm mt-5 ">
  <figure className="bg-base-300">
    <img className="w-full h-[200px] object-contain p-2"
      src={image} alt={title} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{title}</h2>
    <p>{description.length > 200 ? description.slice(0, 200) + "..." : description}</p>
    <div className="card-actions justify-between">
      <span className="text-xl">$ {price} </span>
      <button onClick={addCart} className="btn btn-primary">add card</button>
    </div>
  </div>
</li>
    
  )
}

export default ProductCard
