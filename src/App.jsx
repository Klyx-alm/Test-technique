import { useState } from "react"
import ServiceCard from "./components/ServiceCard.jsx"
import ServiceFilter from "./components/ServiceFilter.jsx"
import ServiceForm from "./components/ServiceForm.jsx"

const initialServices = [
  {
    id: 1,
    title: "Création de site web",
    category: "Développement",
    price: 150000,
    description: "Création de sites vitrines et applications web."
  },
  {
    id: 2,
    title: "Gestion des réseaux sociaux",
    category: "Marketing",
    price: 100000,
    description: "Création de contenus et animation des pages sociales."
  },
  {
    id: 3,
    title: "Identité visuelle",
    category: "Design",
    price: 75000,
    description: "Création de logo, charte graphique et supports visuels."
  }
]

function App() {
  const [services, setServices] = useState(initialServices)
  const [categorieFiltre, setCategorieFiltre] = useState("Tous")

  const ajouterService = (nouveauService) => {
    setServices([...services, nouveauService])
  }

  const supprimerService = (id) => {
    setServices(services.filter((service) => service.id !== id))
  }


  const servicesAffiches =
    categorieFiltre === "Tous"
      ? services
      : services.filter((service) => service.category === categorieFiltre)

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <h1 className="text-3xl font-bold text-center text-purple-800 mb-8">
        Catalogue de services
      </h1>

      <ServiceForm onAjouterService={ajouterService} />

      <ServiceFilter
        categorieActive={categorieFiltre}
        onChangerCategorie={setCategorieFiltre}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {servicesAffiches.map((service) => (
          <ServiceCard key={service.id} service={service} onSupprimer={supprimerService} />
        ))}
      </div>
    </div>
  )
}

export default App