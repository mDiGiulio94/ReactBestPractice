import Accordion from "./components/Accordion/accordion";
import SearchableList from "./components/SearchableList/SearchableList";

import savannaImg from "./assets/african-savanna.jpg";
import amazonImg from "./assets/amazon-river.jpg";
import caribbeanImg from "./assets/caribbean-beach.jpg";
import desertImg from "./assets/desert-dunes.jpg";
import forestImg from "./assets/forest-waterfall.jpg";
import Place from "./Places";

const PLACES = [
  {
    id: "african-savanna",
    image: savannaImg,
    title: "African Savanna",
    description: "Experience the beauty of nature.",
  },
  {
    id: "amazon-river",
    image: amazonImg,
    title: "Amazon River",
    description: "Get to know the largest river in the world.",
  },
  {
    id: "caribbean-beach",
    image: caribbeanImg,
    title: "Caribbean Beach",
    description: "Enjoy the sun and the beach.",
  },
  {
    id: "desert-dunes",
    image: desertImg,
    title: "Desert Dunes",
    description: "Discover the desert life.",
  },
  {
    id: "forest-waterfall",
    image: forestImg,
    title: "Forest Waterfall",
    description: "Listen to the sound of the water.",
  },
];

function App() {
  return (
    <>
      <main>
        <section>
          <h2> Why work with us</h2>
          <Accordion className="accordion">
            <Accordion.Item className="accordion.Item">
              <Accordion.Title className="accordion-item-title">
                We got 20 years of experience
              </Accordion.Title>
              <Accordion.Content
                id="experiance"
                className="accordion-item-content"
              >
                <article>
                  <p>You can&apos;t go wrong with us.</p>
                  <p>
                    We are in the business of planning individualized vacation
                    trips
                  </p>
                </article>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item id="local-guide" className="accordion-item">
              <Accordion.Title className="accordion-item-title">
                We are working with loal guides
              </Accordion.Title>
              <Accordion.Content className="accordion-item-content">
                <article>
                  <p>We are not alone from our office</p>
                  <p>
                    We are working with 20 local guides to give the best
                    experience
                  </p>
                </article>
              </Accordion.Content>
            </Accordion.Item>
          </Accordion>
          <SearchableList items={PLACES} itemKey={(item) => item.id}>
            {(item) => <Place item={item} />}
          </SearchableList>
          <SearchableList items={["item 1", "item 2"]} itemKey={(item) => item}>
            {(item) => <Place item={item} />}
          </SearchableList>
        </section>
      </main>
    </>
  );
}

export default App;
