import React, { useEffect, useState } from "react";
import DefaultLayout from "../layouts/DefaultLayout";
import { FaUser, FaPhone, FaEnvelope } from "react-icons/fa";
import { getParticipants } from "../services/apiServices.js"
import "../index.css";

function Rubrica() {
  const [search, setSearch] = useState("");
  const [partecipanti, setPartecipanti] = useState([]);

  useEffect(() => {
    getParticipants().then((data) => setPartecipanti(data));
  }, []);

  const filtrati = partecipanti.filter((p) =>
    (p.nome + " " + p.cognome).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DefaultLayout>
      <div className="rubrica-page">
        {/* Contenitore con cornice dorata */}
        <div className="rubrica-container">
          <h2 className="rubrica-title">Rubrica Partecipanti</h2>
          <input
            type="text"
            placeholder="Cerca per nome o cognome..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-bar"
          />
        </div>

        {/* Lista partecipanti */}
        <div className="rubrica-list">
          {filtrati.map((p, i) => (
            <div key={i} className="rubrica-item">
              <h3>
                <FaUser /> {p.nome} {p.cognome}
              </h3>
              <p>
                <FaPhone /> {p.telefono}
              </p>
              <p>
                <FaEnvelope /> {p.email}
              </p>
            </div>
          ))}
        </div>
      </div>
    </DefaultLayout>
  );
}

export default Rubrica;
