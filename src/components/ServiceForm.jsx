import { useState } from "react"

function ServiceForm({ onAjouterService }) {
  const [titre, setTitre] = useState("")
  const [categorie, setCategorie] = useState("Développement")
  const [prix, setPrix] = useState("")
  const [description, setDescription] = useState("")
  const [erreur, setErreur] = useState("")

  const gererSoumission = (e) => {
    e.preventDefault()

    if (!titre.trim() || !description.trim() || !prix) {
      setErreur("Tous les champs sont obligatoires.")
      return
    }

    if (Number(prix) <= 0) {
      setErreur("Le prix doit être supérieur à 0.")
      return
    }

    const nouveauService = {
      id: Date.now(),
      title: titre,
      category: categorie,
      price: Number(prix),
      description: description,
    }

    onAjouterService(nouveauService)

    setTitre("")
    setCategorie("Développement")
    setPrix("")
    setDescription("")
    setErreur("")
  }

  return (
    <form onSubmit={gererSoumission} className="bg-gray-50 p-4 rounded-lg mb-6 max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-3">Ajouter un service</h2>

      {erreur && (
        <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-3">{erreur}</p>
      )}

      <input
        type="text"
        placeholder="Titre"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        className="border rounded px-3 py-2 w-full mb-2"
      />

      <select
        value={categorie}
        onChange={(e) => setCategorie(e.target.value)}
        className="border rounded px-3 py-2 w-full mb-2"
      >
        <option value="Développement">Développement</option>
        <option value="Marketing">Marketing</option>
        <option value="Design">Design</option>
      </select>

      <input
        type="number"
        placeholder="Prix (FCFA)"
        value={prix}
        onChange={(e) => setPrix(e.target.value)}
        className="border rounded px-3 py-2 w-full mb-2"
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border rounded px-3 py-2 w-full mb-3"
      />

      <button
        type="submit"
        className="bg-purple-700 text-white px-4 py-2 rounded w-full hover:bg-purple-800"
      >
        Ajouter
      </button>


      
    </form>
  )
}

export default ServiceForm