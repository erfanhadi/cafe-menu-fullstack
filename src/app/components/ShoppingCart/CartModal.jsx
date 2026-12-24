import ModalContent from "./ModalContent"
import ModalFooter from "./ModalFooter"
import ModalHeader from "./ModalHeader"

function CartModal() {
    return (
        <div className="w-full h-full bg-coffee-dark/60 backdrop-blur-xl fixed z-80 inset-0">
            <div className="z-100 w-[30%] h-[80%] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl flex flex-col justify-between mt-7
            bg-coffee-brown shadow-lg shadow-coffee-latte border border-coffee-latte overflow-hidden">
                <ModalHeader/>
                <ModalContent/>
                <ModalFooter/>
            </div>
        </div>
    )
}

export default CartModal