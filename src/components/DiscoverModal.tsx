import { useEffect, useState } from "react";
import { EVENTS } from "../data/events";
import { useNavigate } from "react-router-dom";

type DiscoverModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function DiscoverModal({
  open,
  onClose,
}: DiscoverModalProps) {

  const [discovering, setDiscovering] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<(typeof EVENTS)[0] | null>(null);
  const [currentTitle, setCurrentTitle] = useState("");

  const navigate = useNavigate();


  useEffect(() => {
    if (open) {
      setDiscovering(false);
      setSelectedEvent(null);
      setCurrentTitle("");
    }
  }, [open]);


  if (!open) return null;


  const handleDiscover = () => {

    setSelectedEvent(null);
    setDiscovering(true);

    let index = 0;


    const interval = setInterval(() => {
      setCurrentTitle(EVENTS[index % EVENTS.length].title);
      index++;
    }, 80);


    setTimeout(() => {

      clearInterval(interval);


      const random =
        EVENTS[Math.floor(Math.random() * EVENTS.length)];


      setSelectedEvent(random);
      setCurrentTitle(random.title);

      setDiscovering(false);


    }, 1200);

  };



  return (

    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/40
        backdrop-blur-sm
      "
    >


      <div
        className="
          relative
          w-[480px]
          max-w-[90vw]
          rounded-[32px]
          bg-gradient-to-br
          from-white
          via-violet-50
          to-indigo-50
          shadow-2xl
          p-8
          overflow-hidden
          animate-in
          zoom-in-95
          duration-300
        "
      >


        {/* Glow Effects */}

        <div className="
          absolute
          -top-24
          -left-24
          w-56
          h-56
          rounded-full
          bg-violet-300/20
          blur-3xl
        "/>


        <div className="
          absolute
          -bottom-20
          -right-20
          w-64
          h-64
          rounded-full
          bg-pink-300/20
          blur-3xl
        "/>


        {/* Stars */}

        <div className="
          absolute
          top-20
          left-20
          text-yellow-400
          text-xl
        ">
          ✨
        </div>


        <div className="
          absolute
          top-32
          right-24
          text-violet-400
        ">
          ✦
        </div>


        <div className="
          absolute
          bottom-24
          left-24
          text-pink-400
        ">
          ✧
        </div>




        {/* Close Button */}

        <button
          onClick={onClose}
          className="
            absolute
            top-5
            right-5
            w-10
            h-10
            rounded-full
            bg-white/80
            backdrop-blur
            shadow
            hover:bg-white
            transition
            flex
            items-center
            justify-center
          "
        >
          ✕
        </button>





        <div className="text-center">


          {/* First Screen */}

          {!discovering && !selectedEvent && (

            <>


              <h2 className="
                text-3xl
                font-bold
                leading-tight
              ">


                <span className="mr-2">
                  ✨
                </span>


                Discover


                <span
                  className="
                    bg-gradient-to-r
                    from-violet-600
                    to-indigo-600
                    bg-clip-text
                    text-transparent
                  "
                >
                  {" "}Something New
                </span>


              </h2>



              <div
                className="
                  mt-8
                  text-6xl
                  animate-bounce
                "
              >
                🎲
              </div>




              <p
                className="
                  mt-5
                  text-lg
                  text-gray-600
                "
              >
                Ready for a surprise?
              </p>



              <p
                className="
                  mt-2
                  text-sm
                  text-gray-500
                  max-w-md
                  mx-auto
                "
              >
                MeetPoint will discover an event that matches your interests.
              </p>




              <button
                onClick={handleDiscover}
                className="
                  mt-8
                  w-full
                  rounded-2xl
                  py-3
                  bg-gradient-to-r
                  from-violet-600
                  to-indigo-600
                  text-white
                  font-semibold
                  text-lg
                  shadow-lg
                  hover:scale-[1.03]
                  hover:shadow-violet-400/40
                  transition-all
                  duration-300
                "
              >
                Discover Event
              </button>


            </>

          )}






          {/* Searching Screen */}

          {discovering && (

            <>

              <div
                className="
                  text-6xl
                  animate-spin
                "
              >
                🎲
              </div>



              <h2
                className="
                  mt-6
                  text-xl
                  font-bold
                "
              >
                Finding your next event...
              </h2>




              <p
                className="
                  mt-4
                  text-base
                  font-semibold
                  text-violet-600
                "
              >
                {currentTitle}
              </p>


            </>

          )}






          {/* Result Screen */}

          {!discovering && selectedEvent && (

            <>


              <div className="text-5xl">
                🎉
              </div>



              <h2
                className="
                  mt-4
                  text-2xl
                  font-bold
                "
              >
                We found one!
              </h2>




              <h3
                className="
                  mt-4
                  text-xl
                  font-semibold
                "
              >
                {selectedEvent.title}
              </h3>




              <p className="mt-3 text-gray-600">
                📍 {selectedEvent.location}
              </p>



              <p className="text-gray-600">
                📅 {selectedEvent.date}
              </p>





              <button

                onClick={() => {

                  onClose();

                  navigate(`/events/${selectedEvent.id}`);

                }}


                className="
                  mt-8
                  w-full
                  rounded-2xl
                  py-4
                  bg-gradient-to-r
                  from-violet-600
                  to-indigo-600
                  text-white
                  font-semibold
                  text-lg
                  shadow-lg
                  hover:scale-[1.03]
                  transition-all
                "

              >
                View Event
              </button>


            </>

          )}



        </div>


      </div>


    </div>

  );
}
