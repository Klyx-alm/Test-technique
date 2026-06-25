function ServiceCard({ service, onSupprimer }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <h3 className="text-lg font-bold text-gray-800">{service.title}</h3>
      <span className="inline-block bg-blue-100 text-blue-700 text-sm px-2 py-1 rounded mt-1">
        {service.category}
      </span>
      <p className="text-gray-600 mt-2">{service.description}</p>
      <p className="text-purple-700 font-semibold mt-2">
        {service.price.toLocaleString()} FCFA
      </p>

    <button className="bg-red-500 text-white px-4 py-2 rounded mt-3 hover:bg-red-600" onClick={() => onSupprimer(service.id)}>
      Supprimer
    </button>
    
    </div>
  )
}

export default ServiceCard