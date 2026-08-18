import { createContext } from "react";
import AccordionTitle from "./AccordionTitle";

const AccordionItemContext = createContext();

export function useAccordionItemContext(){
const ctx = useContext(AccordionItem);

if(!ctx){
 throw new Error('Accordion item related component must be wrapped by Accordion.Item')
}
}


export default function AccordionItem({ id, children, className }) {
  return (
    <>
      <AccordionItemContext.Provider value={id}>
        <li className={className}>{children}</li>;
      </AccordionItemContext.Provider>
    </>
  );
}
