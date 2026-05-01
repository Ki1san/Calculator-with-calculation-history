import { useState, useEffect } from "react";
import '../css/Calculator.css'
import History from "./History";

const Calculator: React.FC = () =>
{
    const [input, setInput] = useState<string>('')
    const [history, setHistory] = useState<string[]>([])

    useEffect(() =>
    {
        const saveInput = localStorage.getItem('CalculatorInput')
        const saveHistory = localStorage.getItem('CalculatorHistory')
        if(saveInput)
        {
            setInput(saveInput)
        }
        if(saveHistory)
        {
            setHistory(JSON.parse(saveHistory))
        }
    }, [])

    useEffect(() => 
    {
        localStorage.setItem('CalculatorInput', input)
        localStorage.setItem('CalculatorHistory', JSON.stringify(history))
    }, [input, history])

    const handleClick = (value: string) =>
    {
        setInput(prev => prev + value)
    }

    const handleClear = () =>
    {
        setInput('')
        localStorage.removeItem('CalculatorInput')
        setHistory([])
        localStorage.removeItem('CalcilatorHistory')
    }

    const handleCalculate = () =>
    {
        try{
            const result = eval(input)
            setHistory(prev => [...prev, `${input} = ${result}`])
            setInput(result.toString())
        }
        catch{
            setInput("error")
        }
    }

    return(
        <div className="calculator-desk">
            <div className="calculator">
                <input type="text" value={input} readOnly placeholder="0"/>
                <div className="buttons">
                    {['7', '8', '9', '/',
                        '4', '5', '6', '*',
                        '1', '2', '3', '-',
                        '.', '0', '=', '+'
                    ].map((btn, i) => (
                        <button 
                            key={i}
                            onClick={() => btn === '=' ? handleCalculate() : handleClick(btn)}>
                            {btn}
                        </button>
                    ))}
                    <button onClick={handleClear}>C</button>
                </div>
            </div>
            
            <div className="history">
                <History history={history} />
            </div>
        </div>
    )
}

export default Calculator