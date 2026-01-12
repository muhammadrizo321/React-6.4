import useApi from "../../hooks/useApi"
import Footer from "../../components/Footer/Footer"
import Navbar from "../../components/Navbar/Navbar"
import ProductCard from "../../components/ProductCard"
import Loading from "../../components/Loading/Loading"


function Home() {
    const {data, loading} = useApi()
    if (loading) return <Loading/>
  return (
    <>
      <Navbar/>
      <main className="grow"></main>
      <div className="container">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
{data && data.map((product) => {
    return <ProductCard key={product.id} product={product}/>
})}
      </ul>
      </div>
      <Footer/>
    </>
  )
}

export default Home
