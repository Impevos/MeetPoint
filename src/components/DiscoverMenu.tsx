import { useTranslation } from 'react-i18next'
import { useState } from "react";
import DiscoverModal from "./DiscoverModal";

type DiscoverMenuProps = {
  onOpen?: () => void;
};

export default function DiscoverMenu({ onOpen }: DiscoverMenuProps) {
  const { t } = useTranslation()

  const [open, setOpen] = useState(false);


  return (
    <>

      <button
        onClick={() => {
        console.log("Discover clicked");
        onOpen?.();

        setTimeout(() => {
            setOpen(true);
        }, 100);
        }}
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
        {t('nav.discover')}
      </button>



      <DiscoverModal
        open={open}
        onClose={() => setOpen(false)}
      />


    </>
  );
}
