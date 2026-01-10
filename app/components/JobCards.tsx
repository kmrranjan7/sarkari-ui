const JobCards = () => {
    const cards = [
      { title: "Latest Jobs", count: "1250+", link: "/latest-job" },
      { title: "Admit Card", count: "320+", link: "/admit-card" },
      { title: "Results", count: "540+", link: "/result" },
      { title: "Admission", count: "210+", link: "/admission" },
      { title: "Syllabus", count: "150+", link: "/syllabus" },
      { title: "Answer Key", count: "98+", link: "/answer-key" },
    ];
  
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-lg font-semibold mb-4">Quick Access</h2>
  
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {cards.map((card) => (
            <a
              key={card.title}
              href={card.link}
              className="bg-white border rounded-xl shadow-sm p-4 text-center hover:shadow-md hover:border-blue-500 transition-all"
            >
              <h3 className="text-sm font-semibold text-gray-800">
                {card.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {card.count} Posts
              </p>
            </a>
          ))}
        </div>
      </div>
    );
  };
  
  export default JobCards;