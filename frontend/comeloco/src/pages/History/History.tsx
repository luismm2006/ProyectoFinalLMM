import { useHistory } from "./hooks/useHistory";

export default function History(){
    const {historyResponse, error} = useHistory();

    if (error) return <p>Error: {error}</p>;
    return(
        <>
            {historyResponse.map((hR) => (
                <div key={hR.id}>
                    <h1>{hR.date}</h1>
                    <ul>
                        {hR.orderProductDTO.map((oR, index) => (
                            <li key={index}>{oR.name} - {oR.type}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}