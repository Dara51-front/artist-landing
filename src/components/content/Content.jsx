import { Hero } from "./components";
import { About } from "./components/About/About";
import { Works } from "./components/Paintings/Works.jsx";
import { Contacts } from "./components/Contacts/Contacts.jsx";
import { Form } from "./components/Contact_me/Form.jsx";
import { Lightbox } from "./components/Paintings/components/Lightbox.jsx";
import styled from "styled-components";
import { useState } from "react";

const ContentContainer = ({ className }) => {
  const [lightbox, setLightbox] = useState(null);

  const open = (items, index) => setLightbox({ items, index });
  const close = () => setLightbox(null);
  const change = (index) => setLightbox((lb) => ({ ...lb, index }));

  return (
    <div className={className}>
      <Hero />
      <About />
      <Works section="painting" number="02" onOpen={open} />
      <Works section="sculpture" number="03" onOpen={open} />
      <Contacts />
      <Form />

      {lightbox && (
        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onClose={close}
          onChange={change}
        />
      )}
    </div>
  );
};

export const Content = styled(ContentContainer)``;
