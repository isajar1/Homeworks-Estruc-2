import { useMemo, useState } from "react";
import { Graph } from "react-d3-graph";
import {
  CityGraph,
  cities,
  friendships,
  people,
  type City,
} from "./lib/cityGraph";
import "./styles/main.scss";

function App() {
  const [selectedCity, setSelectedCity] = useState<City>(cities[0]);

  const graph = useMemo(() => {
    const cityGraph = new CityGraph();

    cities.forEach((city) => cityGraph.addCity(city));
    people.forEach((person) => cityGraph.addPerson(person));
    friendships.forEach(([personOne, personTwo]) =>
      cityGraph.addFriendship(personOne, personTwo)
    );

    return cityGraph;
  }, []);

  const residents = useMemo(
    () => graph.getPeopleByCity(selectedCity.name),
    [graph, selectedCity]
  );

  const graphData = useMemo(() => graph.toD3Graph(), [graph]);

  const graphConfig = {
    directed: false,
    height: 520,
    width: 780,
    panAndZoom: true,
    staticGraph: false,
    linkHighlightBehavior: true,
    nodeHighlightBehavior: true,
    d3: {
      gravity: -220,
      linkLength: 160,
    },
    node: {
      size: 420,
      fontSize: 12,
      highlightStrokeColor: "#0f172a",
      renderLabel: true,
    },
    link: {
      highlightColor: "#38bdf8",
      strokeWidth: 2,
    },
  };

  return (
    <main className="graph-app">
      <section className="graph-hero">
        <div>
          <span className="badge text-bg-info mb-3">Challenge 10</span>
          <h1>Friends and Cities Graph</h1>
          <p className="mb-0">
            Every person is a node, every city is a node, and each person is linked
            to the city where they live.
          </p>
        </div>
      </section>

      <section className="row g-4 mt-1">
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h4">City filter</h2>
              <label className="form-label mt-3">Choose a city</label>
              <select
                className="form-select"
                value={selectedCity.name}
                onChange={(event) => {
                  const city = cities.find(
                    (item) => item.name === event.target.value
                  );

                  if (city) {
                    setSelectedCity(city);
                  }
                }}
              >
                {cities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>

              <div className="mt-4">
                <h3 className="h5">People who live in {selectedCity.name}</h3>
                <ul className="resident-list">
                  {residents.map((person) => (
                    <li key={person.name}>
                      <strong>{person.name}</strong> - {person.age} years old
                    </li>
                  ))}
                </ul>
              </div>

              <div className="info-box mt-4">
                <p className="mb-1">
                  <strong>Total people:</strong> {people.length}
                </p>
                <p className="mb-1">
                  <strong>Total cities:</strong> {cities.length}
                </p>
                <p className="mb-0">
                  <strong>Friend relations:</strong> {friendships.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="card shadow-sm h-100">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">Graph view</h2>
              <div className="graph-wrapper">
                <Graph
                  id="friends-cities-graph"
                  data={graphData}
                  config={graphConfig}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
