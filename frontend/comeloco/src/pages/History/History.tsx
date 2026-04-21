import React, { useState } from 'react';


import './History.css';
import { useHistory } from './Hooks/useHistory';

 

export default function History() {

  const { historyResponse, error, loadingCustom } = useHistory();

  const [showAll, setShowAll] = useState(false);

 

  if (loadingCustom || error) {
    return (
      <div className="profile-container">
        <div className="loader-container">
          <div className="dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <div className="dots2">
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
          </div>
          <div className="circle"></div>
        </div>
        {error && <p className="error-message">{error}</p>}
      </div>
    );
  }

 

  if (error) return <p className="empty-history">{error}</p>;

 

  const visibleHistory = showAll

    ? historyResponse

    : historyResponse.slice(0, 3);

 

  return (

    <div className="history-container">

      {visibleHistory.map(hR => (

        <div key={hR.id} className="history-card">

          <div className="history-left">

            <h2 className="history-date">

              Pedido del: {new Date(hR.date).toLocaleDateString()}

            </h2>

 

            <h3>Productos:</h3>

            <ul className="history-products">

              {hR.orderProductDTO.map((oR, index) => (

                <li key={index}>

                  {oR.name}

                  <span className={`tag tag-${oR.type.toLowerCase()}`}>

                    {oR.type}

                  </span>

                </li>

              ))}

            </ul>

          </div>

 

          <div className="history-right">

            <p>

              <strong>Pago precio total:</strong> {hR.totalPrice} €

            </p>

            <p>

              <strong>Pago puntos total:</strong> {hR.pointsUsed}

            </p>

            <p>

              <strong>Puntos obtenidos:</strong> {hR.totalPoints}

            </p>

          </div>

        </div>

      ))}

 

      {historyResponse.length > 3 && (

        <button className="history-button" onClick={() => setShowAll(!showAll)}>

          {showAll ? 'Ver menos' : 'Ver todos'}

        </button>

      )}

    </div>

  );

}