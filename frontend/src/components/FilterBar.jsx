import supabase from "../supabaseClient";
import { Link, NavLink } from "react-router-dom";
import { BsBag } from "react-icons/bs";
import Search from "./Search";
import { useRef, useState, useEffect } from "react";
import { FiChevronRight } from "react-icons/fi";

function FilterBar() {
  const categoryRef = useRef(null);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Check whether more categories are available to the right
  const checkScroll = () => {
  const container = categoryRef.current;

  if (container) {
    setCanScrollRight(
      container.scrollLeft + container.clientWidth <
      container.scrollWidth - 2
    );

    // Remember the category scroll position
    sessionStorage.setItem(
      "categoryScrollPosition",
      String(container.scrollLeft)
    );
  }
};

  useEffect(() => {
  // Restore the previous category scroll position
  const savedPosition = sessionStorage.getItem(
    "categoryScrollPosition"
  );

  if (categoryRef.current && savedPosition !== null) {
    categoryRef.current.scrollLeft = Number(savedPosition);
  }

  checkScroll();

  window.addEventListener("resize", checkScroll);

  return () => {
    window.removeEventListener("resize", checkScroll);
  };
}, []);

  // Scroll to reveal additional categories
  const scrollRight = () => {
    categoryRef.current?.scrollBy({
      left: 150,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-[#C5AE98] px-6 py-4 border-b border-white/40 md:px-10">
      <div className="flex flex-col-reverse items-stretch gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
        <div className="relative flex min-w-0 flex-1 items-center">
          <div
            ref={categoryRef}
            onScroll={checkScroll}
            className="flex min-w-0 flex-1 gap-6 overflow-x-auto overflow-y-hidden whitespace-nowrap font-sans text-base text-white xl:gap-18 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          <NavLink 
            
                        to= "/Shop" 
                        className={({ isActive }) => 
                        `inline-block transition duration-200 hover:scale-105 ${
                        isActive ? "text-[#8B6B4A]" : ""}`
                        }    
                    > All Products
                    </NavLink>

                    <NavLink 
            
                        to= "/allNaturalShop" 
                        className={({ isActive }) => 
                        `inline-block transition duration-200 hover:scale-105 ${
                        isActive ? "text-[#8B6B4A]" : ""}`
                        }    
                    > All Natural Soaps
                    </NavLink>

          <NavLink 
            
                        to= "/coconutOilShop" 
                        className={({ isActive }) => 
                        `inline-block transition duration-200 hover:scale-105 ${
                        isActive ? "text-[#8B6B4A]" : ""}`
                        }    
                    > Coconut Oil Soaps
                    </NavLink>

          <NavLink 
            
                        to= "/organicShop" 
                        className={({ isActive }) => 
                        `inline-block transition duration-200 hover:scale-105 ${
                        isActive ? "text-[#8B6B4A]" : ""}`
                        }    
                    > Organic Soaps
                    </NavLink>
          
          
           <NavLink 
            
                        to= "/soapDishShop" 
                        className={({ isActive }) => 
                        `inline-block transition duration-200 hover:scale-105 ${
                        isActive ? "text-[#8B6B4A]" : ""}`
                        }    
                          > Soap Dishes
                        </NavLink>
            </div>

            {/* Mobile category scroll indicator */}
            {canScrollRight && (
              <button
                type="button"
                onClick={scrollRight}
                aria-label="Scroll to more categories"
                className="shrink-0 pl-2 text-white cursor-pointer lg:hidden"
              >
                <FiChevronRight size={20} />
              </button>
            )}
          </div>

          <div className="w-full lg:ml-auto lg:w-auto">
            <Search />
          </div>
    </div>
  </div>
  );
}

export default FilterBar;