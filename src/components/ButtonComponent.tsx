import { useRef, type ChangeEvent } from "react";
import { usePapaParse } from 'react-papaparse';
import type OptimizationFlight from "../entity/OptimizationFlight";

type Props = {
    updateItenMenu: (nombre: OptimizationFlight) => void;
    displayOptimization: (nombre: boolean) => void;
};

const Button: React.FC<Props> = ({ updateItenMenu, displayOptimization }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { readString } = usePapaParse();

    const serverUrl = "http://localhost:5181/WeatherForecast/optimizationFlight"; // Ajusta la URL a tu endpoint ASP.NET

    const postJsonData = async (data: unknown[]): Promise<void> => {

        try {
            const res = await fetch(serverUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                const text = await res.text();
                throw new Error(text || `Error del servidor: ${res.status}`);
            }

            const responseJson = await res.json().catch(() => null);
            if (responseJson) {
                updateItenMenu(responseJson)
                displayOptimization(true)
            }

        } catch (error) {
            console.error("Error enviando datos:", error);
        }
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            const reader = new FileReader();

            reader.onload = (e) => {
                const csvString = e.target?.result as string;
                readString(csvString, {
                    header: true, // Treat the first row as headers
                    complete: (results) => {
                        postJsonData(results.data);
                    },
                    error: (error) => {
                        console.error("Error parsing CSV:", error);
                    },
                });
            };
            reader.readAsText(file);
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click(); // click
    };
    return (
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
                multiple
                accept=".csv"
            />
            <button style={{ border: "2px solid #8d8d8dff"}} onClick={handleButtonClick} type="button" className="">Optimize Next Flight</button>
        </div>
    );
}

export default Button;
