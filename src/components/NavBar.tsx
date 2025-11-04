import { useRef, useState, type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import { usePapaParse } from 'react-papaparse';
import type OptimizationFlight from "../entity/OptimizationFlight";
import Button from "./ButtonComponent";
import "../styles/Menu.css"

type Props = {
  updateVisibility: (nuevoValor: boolean) => void;
  visibleButton: boolean;
  updateItenMenu: (nombre: string[]) => void;
  optimizationFlights: (nombre: OptimizationFlight) => void;
  displayOptimization: (nombre: boolean) => void;
  changeItem: () => void;
};

const NavBar: React.FC<Props> = ({ updateVisibility, visibleButton, updateItenMenu, optimizationFlights, displayOptimization, changeItem}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    //const [jsonData, setJsonData] = useState<any[] | null>(null);
    const { readString } = usePapaParse();

    const serverUrl = "http://localhost:5181/WeatherForecast"; // Ajusta la URL a tu endpoint ASP.NET

    const [uploadStatus, setUploadStatus] = useState<string | null>(null);
    const [visible, setVisible] = useState(visibleButton);

    const postJsonData = async (data: unknown[]): Promise<void> => {
        setUploadStatus("Enviando...");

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
            }
            setUploadStatus("Enviado correctamente");

        } catch (error) {
            console.error("Error enviando datos:", error);
            setUploadStatus(`Error al enviar: ${error instanceof Error ? error.message : String(error)}`);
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
                        //setJsonData(results.data);
                        postJsonData(results.data);
                        console.log("Parsed CSV to JSON:", results.data);
                        updateVisibility(true); // Call the function to post data after parsing
                    },
                    error: (error) => {
                        console.error("Error parsing CSV:", error);
                        //setJsonData(null);
                    },
                });
            };
            reader.readAsText(file);
            //setVisible(true);
        }
    };

    const handleButtonClick = () => {
        changeItem()
        fileInputRef.current?.click();
    };
    return (
        <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-actions">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden-input"
            multiple
            accept=".csv"
          />
          <button onClick={handleButtonClick} type="button" className="load-btn">
            Load Historical Flights
          </button>
          {visibleButton && (
            <Button
              updateItenMenu={optimizationFlights}
              displayOptimization={displayOptimization}
            />
          )}
        </div>
      </div>
    </nav>
    );
}

export default NavBar;
