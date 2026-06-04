import { useState } from "react";

import { evenementsClub } from "./data";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fr-MA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function Events() {
  const [filter, setFilter] = useState("all");

  const filteredEvents =
    filter === "all"
      ? evenementsClub
      : evenementsClub.filter((e) => e.status === filter);

  return (
    <section className="px-6 py-10 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-semibold text-[#0A2240]">
          Événements Enactus
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-1.5 rounded-full text-sm border transition
              ${
                filter === "all"
                  ? "bg-[#E69121] text-white border-[#E69121]"
                  : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"
              }`}
          >
            Tous
          </button>

          <button
            onClick={() => setFilter("A venir")}
            className={`px-4 py-1.5 rounded-full text-sm border transition
              ${
                filter === "A venir"
                  ? "bg-[#E69121] text-white border-[#E69121]"
                  : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"
              }`}
          >
            À venir
          </button>

          <button
            onClick={() => setFilter("Passe")}
            className={`px-4 py-1.5 rounded-full text-sm border transition
              ${
                filter === "Passe"
                  ? "bg-[#E69121] text-white border-[#E69121]"
                  : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"
              }`}
          >
            Passés
          </button>
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <p className="text-center text-gray-400 py-16">
          Aucun événement trouvé.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white border border-gray-200 rounded-xl p-5
                         hover:-translate-y-1 transition-transform duration-200
                         relative overflow-hidden"
            >
              <div
                className={`absolute left-0 top-0 h-full w-1 rounded-l-xl
                  ${
                    event.status === "A venir" ? "bg-[#E69121]" : "bg-gray-400"
                  }`}
              />

              <div className="pl-3">
                <span
                  className={`inline-block text-xs font-medium px-3 py-1
                    rounded-full mb-3
                    ${
                      event.status === "Passe"
                        ? "bg-[#FFF3E0] text-[#E69121]"
                        : "bg-gray-100 text-gray-500"
                    }`}
                >
                  {event.status === "A venir" ? "À venir" : "Passé"}
                </span>

                <h3 className="font-semibold text-[#0A2240] mb-1">
                  {event.title}
                </h3>

                <p className="text-sm text-[#282828] mb-4 leading-relaxed">
                  {event.desc}
                </p>

                <div className="flex flex-col gap-1 text-xs text-gray-400">
                  <span>📅 {event.date}</span>
                  <span>📍 {event.lieu}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}