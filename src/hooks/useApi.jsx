import { useEffect, useState } from "react"
import { baseAxsios } from "../api/baseAxios"


function useApi() {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    const getData = async () => {
        setLoading(true)
try {
const respons = await baseAxsios()
setData(respons.data)
} catch(error) {
setError(error.message)
} finally {
    setLoading(false)
}
    }

    useEffect(()=>{
        getData()
    },[])

  return (
    {data,loading,error}
  )
}

export default useApi
