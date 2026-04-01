import { useDispatch, useSelector } from "react-redux";

import { toggleTheme } from "../features/themeSlice";

export default function NavBar() {

  const dispatch = useDispatch();

  const darkMode = useSelector((state) => state.theme.darkMode);

  return (

    <nav className="flex justify-between items-center p-4 shadow-md bg-white dark:bg-gray-900 border-b dark:border-gray-700">

      <h1 className="text-xl font-bold">My Portfolio</h1>

      <button 

        onClick={() => dispatch(toggleTheme())} 

        className="px-5 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg transition-colors"

      >

        {darkMode ? "Light" : "Dark"}

      </button>

    </nav>

  );

}