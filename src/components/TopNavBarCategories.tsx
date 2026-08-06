import { useState } from "react";
import { Link } from "react-router-dom";

const CATEGORIES = [
  {
    name: "Tech",
    icon: "💻",
    link: "/events?category=tech",
  },
  {
    name: "Workshop",
    icon: "🔧",
    link: "/events?category=workshop",
  },
  {
    name: "Music",
    icon: "🎵",
    link: "/events?category=music",
  },
  {
    name: "Business",
    icon: "💼",
    link: "/events?category=business",
  },
  {
    name: "Art",
    icon: "🎨",
    link: "/events?category=art",
  },
  {
    name: "Sports",
    icon: "⚽",
    link: "/events?category=sports",
  },
];


export default function TopNavBarCategories() {

  const [open, setOpen] = useState(false);


  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >

      {/* Categories Button */}
      <button
        onClick={() => setOpen(!open)}
        className="
          flex
          items-center
          gap-1
          text-on-surface-variant
          font-label-md
          text-label-md
          hover:text-primary
          transition-colors
        "
      >

        Categories

        <span className="material-symbols-outlined text-sm">
          keyboard_arrow_down
        </span>

      </button>



      {/* Dropdown Menu */}
      {open && (

        <div
          className="
            absolute
            top-full
            left-0
            pt-3
            z-50
          "
        >

          <div
            className="
              w-44
              bg-surface-lowest
              border
              border-outline-variant
              rounded-xl
              shadow-lg
              p-2
            "
          >


            <h3
            className="
            px-2
            pb-2
            text-sm
            font-semibold
            border-b
            border-outline-variant
             "
            >
            Categories
            </h3>


            <div className="mt-1 flex flex-col gap-0.5">


              {CATEGORIES.map((category) => (

                <Link
                  key={category.name}
                  to={category.link}
                  className="
                flex
                items-center
                px-2
                py-1.5
                rounded-lg
                text-on-surface
                hover:bg-primary/10
                hover:text-primary
                transition
                "
                >


                  <span className="flex items-center gap-3">

                    <span className="text-base">
                      {category.icon}
                    </span>


                    <span>
                      {category.name}
                    </span>

                  </span>


                </Link>


              ))}


            </div>


          </div>


        </div>

      )}


    </div>
  );
}
