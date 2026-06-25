function ServiceFilter({ categorieActive, onChangerCategorie }) {
    const categories = ["Tous", "Développement", "Design", "Marketing"]

    return (
        <div className="flex flex-wrap gap-2 justify-center mb-6">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onChangerCategorie(cat)}
                    className={cat === categorieActive
              ? "bg-purple-700 text-white px-4 py-2 rounded-full"
              : "bg-gray-200 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-300"
                    }
                >
                    {cat}
                </button>
            ))}


        </div>
                )
            }

            export default ServiceFilter