import { IoLocationOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { useContext, useState } from "react";
import { context } from "../../App";
import logo from '/logo.png'

const Header = () => {
  const {setData} = useContext(context);
  const [val, setVal] = useState("");

  const searchInput = (e) => {
    setVal(e.target.value);
  };

  const passValue = () => {
    if (!val.trim()) return;
    setData(val.trim().toLowerCase());
    setVal("");
  };

  return (
    <header
      className="
      w-full 
      border border-[rgba(124,58,237,0.4)] 
      text-[#dfddd2] 
      rounded-3xl 
      flex flex-col lg:flex-row 
      items-center 
      justify-between 
      gap-4
      sm:px-20
      py-3
      px-3
    "
    >
      {/* Logo */}
      <div className="items-center gap-3 w-15 lg:w-20 hidden lg:flex">
        <img src={logo} alt="logo" className="w-full h-full"/>
        <h1 className="text-3xl xl:text-5xl
 font-bold text-blue-300">Clima</h1>
      </div>

      {/* Search */}
      <div className="lg:w-100 w-full flex items-center gap-2 px-4 py-2 rounded-2xl border border-indigo-400/40 text-indigo-200 bg-[rgba(20,20,40,0.7)]">
        <IoLocationOutline />
        <input
          type="text"
          className="
    bg-transparent w-[100%] outline-none
    text-indigo-100 placeholder-indigo-300
  "
          placeholder="Search Location"
          value={val}
          onChange={searchInput}
          onKeyDown={(e) => e.key === "Enter" && passValue()}
        />

        <button onClick={passValue}>
          <FaSearch />
        </button>
      </div>
    </header>
  );
};

export default Header;
