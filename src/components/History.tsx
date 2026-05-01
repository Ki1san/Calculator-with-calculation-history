import React from "react"
import '../css/History.css'

interface HistroryProps
{
    history: string[]
}
const History: React.FC<HistroryProps> = ({history}) =>
{
    return(
        <div className="history">
                <h3>History</h3>
                <ul>
                    {history.length > 0 ? 
                        (history.map((entry, index) => (
                            <li key={index}>{entry}</li>
                            )))
                    : (<li>Not found</li>)}
                </ul>
        </div>
    )
}

export default History