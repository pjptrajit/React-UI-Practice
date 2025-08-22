import { FaCartArrowDown } from "react-icons/fa";
import cat from './assets/image.png'
function NewFunction(){

    return <>
        
        <img src={cat} alt="cat image" />
        <FaCartArrowDown color="red" size={100} />

    </>
}
export default NewFunction