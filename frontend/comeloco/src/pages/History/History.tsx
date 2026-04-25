import React, { useState } from 'react';


import './History.css';
import { useHistory } from './Hooks/useHistory';
import Loading from '../../components/Loading/Loading';

 

export default function History() {

  const { historyResponse, error, loadingCustom } = useHistory();

  const [showAll, setShowAll] = useState(false);

 

  if (loadingCustom) {
    return <Loading />;
  }

 

  if (error) return <p className="empty-history">{error}</p>;

 

  const visibleHistory = showAll

    ? historyResponse

    : historyResponse.slice(0, 3);

 

  return (

    <div className="history-container">

      {visibleHistory.length === 0 ? (

        <p className="empty-history">No tienes pedidos registrados.</p>

      ) : (

        <>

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

        </>

      )}

    </div>

  );

}