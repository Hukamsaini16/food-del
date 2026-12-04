import { useCallback, useEffect, useState } from 'react'
import "./List.css"
import axios from "axios"
import {toast} from "react-toastify"
import PropTypes from "prop-types"

const List = ({url}) => {

  const [list, setList] = useState([]);

  const fetchList = useCallback(async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if(response.data.success){
        setList(response.data.data)
      }else{
        toast.error(response.data.message || "Error")
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load foods")
    }
  }, [url])

  const removeFood = async (foodId) => {
    try {
      const response = await axios.post(`${url}/api/food/remove`, {id:foodId});
      if(response.data.success){
        await fetchList();
        toast.success(response.data.message)
      }else{
        toast.error(response.data.message || "Error");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to remove food")
    }
  }

  useEffect(()=>{
     fetchList();
  }, [fetchList])

  return (
    <div className='list add flex-col'>
      <p>All Foods List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {
          list.map((item)=>{
            return(
              <div key={item._id} className='list-table-format'>
                  <img src={`${url}/images/`+item.image} alt="" />
                  <p>{item.name}</p>
                  <p>{item.category}</p>
                  <p>${item.price}</p>
                  <p onClick={()=>removeFood(item._id)} className='cursor'>X</p>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default List

List.propTypes = {
  url: PropTypes.string.isRequired
}
