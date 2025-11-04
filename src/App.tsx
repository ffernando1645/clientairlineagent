import { useState } from 'react'
import './App.css'
import Navb from './components/NavBar'
import LeftMenu from './components/LeftMenu'
import { ChartFuelComsume } from './components/ChartFuelComsune'
import type FuelConsume from './entity/FuelConsume'
import { TableReport } from './components/TableReport'
import type OptimizationFlight from './entity/OptimizationFlight'
import OptimizeFlightComponent from './components/OptimizeFlightComponent'
import AirplaneComponent from './components/AirplaneComponent'

function App() {
  const [visible, setVisible] = useState(false);
  const [otro, setOtro] = useState(false);
  const [displayOptimization, setDisplayOptimization] = useState(false);
  const [menuItems, setMenuItems] = useState<string[]>([]);
  const [item, setItem] = useState<string>("");
  const [fuelConsume, setFuelConsume] = useState<FuelConsume>();
  const [fuelConsumeInit, setFuelConsumeInit] = useState<FuelConsume>();
  const [alterRoute, setAlterRoute] = useState<string>("");
  const [optimizationFlight, setOptimizationFlight] = useState<OptimizationFlight>();

  const updateItenMenu = (items: string[]) => setMenuItems(items);
  const setAlternativeRoute = (route: string) => setAlterRoute(route);
  const handleOptimizationFlight = (data: OptimizationFlight) => {
    setOptimizationFlight(data)
    console.log("OptimizationItems: ", optimizationFlight)
  }
  const HandleDisplayOptimization = (items: boolean) => setDisplayOptimization(items);
  const handleMenuItemClick = (item: string) => {
    setItem(item);
    setVisible(true);
    setOtro(true);
  };
  const changeItem = () => {
    if(item){
      setItem('')
      setDisplayOptimization(false)
      setFuelConsume(fuelConsumeInit)
      setOtro(false)
    }
  }
  const handleFuelConsumeUpdate = (data: FuelConsume) => setFuelConsume(data.weatherReports);

  return (
    <span>
      <Navb updateVisibility={setVisible} visibleButton={otro} updateItenMenu={updateItenMenu} optimizationFlights={handleOptimizationFlight} displayOptimization={HandleDisplayOptimization} changeItem={changeItem}/>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <LeftMenu >
          <ul className="my-list">
            {menuItems.map((item, index) => (
              <li key={index} onClick={() => handleMenuItemClick(item)}>{item}</li>
            ))}
          </ul>
        </LeftMenu>
        {!displayOptimization ? (
          <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {item && (
              <>
              <h2 style={{ marginTop: '20px', textAlign: 'center', fontSize: '40px', fontWeight: 'bold' }}>Fuel usage of Previous Flights: {item}</h2>
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'flex-end', marginLeft: '80px' }}>
                <div style={{ flex: '0 0 400px', border: '2px solid black', padding: '10px', alignSelf: 'flex-start', marginTop: '20px', marginRight: '20px' }}>
                  <ChartFuelComsume
                    route={item}
                    handleFuelConsume={handleFuelConsumeUpdate}
                    handleAlterRoute={setAlternativeRoute}
                  />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <h2 style={{ textAlign: 'left', fontSize: '25px', fontWeight: 'bold' }}>Airplane Features</h2>
                  <AirplaneComponent />
                </div>
              </div>
              </>
            )}
            {fuelConsume &&(
              <div style={{ padding: '10px', marginLeft: '80px' }}>
                <h2 style={{ textAlign: 'left', fontSize: '20px', fontWeight: 'bold' }}>Weather forecast for Previous Flights</h2>
                <TableReport handleFuelConsume={fuelConsume} />
              </div>
            )}
          </div>
        ) :
          <div>
            < OptimizeFlightComponent item={item} optimizationObject={optimizationFlight} />
          </div>
        }
      </div>

    </span>
  )
}

export default App
