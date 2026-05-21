export interface City {
  name: string;
}

export interface Person {
  name: string;
  age: number;
  city: string;
}

type VertexType = "city" | "person";

interface Vertex {
  id: string;
  label: string;
  type: VertexType;
}

const graphNodes = new Map<string, Vertex>();
const adjacencyList = new Map<string, Set<string>>();

export const cities: City[] = [
  { name: "Cali" },
  { name: "Bogota" },
  { name: "Medellin" },
];

export const people: Person[] = [
  { name: "Ana", age: 20, city: "Cali" },
  { name: "Luis", age: 22, city: "Bogota" },
  { name: "Sofia", age: 21, city: "Cali" },
  { name: "Mateo", age: 24, city: "Medellin" },
  { name: "Valeria", age: 23, city: "Bogota" },
];

export const friendships: Array<[string, string]> = [
  ["Ana", "Sofia"],
  ["Luis", "Valeria"],
  ["Ana", "Luis"],
  ["Mateo", "Valeria"],
];

function personId(name: string) {
  return `person-${name}`;
}

function cityId(name: string) {
  return `city-${name}`;
}

export class CityGraph {
  addVertex(vertex: Vertex) {
    graphNodes.set(vertex.id, vertex);

    if (!adjacencyList.has(vertex.id)) {
      adjacencyList.set(vertex.id, new Set<string>());
    }
  }

  addEdge(source: string, target: string) {
    adjacencyList.get(source)?.add(target);
    adjacencyList.get(target)?.add(source);
  }

  addCity(city: City) {
    this.addVertex({
      id: cityId(city.name),
      label: city.name,
      type: "city",
    });
  }

  addPerson(person: Person) {
    const currentPersonId = personId(person.name);

    this.addVertex({
      id: currentPersonId,
      label: `${person.name} (${person.age})`,
      type: "person",
    });

    this.addEdge(currentPersonId, cityId(person.city));
  }

  addFriendship(personOne: string, personTwo: string) {
    this.addEdge(personId(personOne), personId(personTwo));
  }

  getPeopleByCity(cityName: string) {
    return people.filter((person) => person.city === cityName);
  }

  toD3Graph() {
    const links: Array<{ source: string; target: string }> = [];
    const seenLinks = new Set<string>();

    adjacencyList.forEach((neighbors, source) => {
      neighbors.forEach((target) => {
        const linkKey = [source, target].sort().join("-");

        if (!seenLinks.has(linkKey)) {
          seenLinks.add(linkKey);
          links.push({ source, target });
        }
      });
    });

    return {
      nodes: Array.from(graphNodes.values()).map((node) => ({
        id: node.id,
        name: node.label,
        color: node.type === "city" ? "#0f172a" : "#38bdf8",
        symbolType: node.type === "city" ? "square" : "circle",
      })),
      links,
    };
  }
}
