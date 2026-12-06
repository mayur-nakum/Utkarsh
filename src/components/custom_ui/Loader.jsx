import { ImSpinner2 } from "react-icons/im";

export default function Loader() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
            <ImSpinner2 size={40} className="animate-spin text-blue-700" />
        </div>
    )
}
