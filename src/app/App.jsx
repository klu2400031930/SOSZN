import { useState } from 'react';
import StartingPage from './components/StartingPage';
import RoleSelection from './components/RoleSelection';
import DeviceSelection from './components/DeviceSelection';
import WatchOrder from './components/WatchOrder';
import WatchActivation from './components/WatchActivation';
import Authentication from './components/Authentication';
import OfficialAuthentication from './components/OfficialAuthentication';
import TouristDashboard from './components/TouristDashboard';
import LiveMap from './components/LiveMap';
import ExplorePlaces from './components/ExplorePlaces';
import PlaceDetails from './components/PlaceDetails';
import EmergencyPage from './components/EmergencyPage';
import WatchStatus from './components/WatchStatus';
import GamificationPage from './components/GamificationPage';
import ProfilePage from './components/ProfilePage';
import PoliceDashboard from './components/PoliceDashboard';
import HospitalDashboard from './components/HospitalDashboard';
import AdminDashboard from './components/AdminDashboard';
import AdminAuthentication from './components/AdminAuthentication';
function App() {
    const [currentScreen, setCurrentScreen] = useState('starting');
    const [userRole, setUserRole] = useState(null);
    const [userData, setUserData] = useState(null);
    const [selectedPlace, setSelectedPlace] = useState(null);
    const [hasWatch, setHasWatch] = useState(false);
    const handleRoleSelect = (role) => {
        setUserRole(role);
        if (role === 'police' || role === 'hospital') {
            setCurrentScreen('authentication');
        }
        else {
            setCurrentScreen('deviceSelection');
        }
    };
    const handleDeviceSelect = (hasExistingWatch) => {
        setHasWatch(hasExistingWatch);
        if (hasExistingWatch) {
            setCurrentScreen('watchActivation');
        }
        else {
            setCurrentScreen('watchOrder');
        }
    };
    const handleWatchOrdered = () => {
        setCurrentScreen('watchActivation');
    };
    const handleWatchActivated = () => {
        setCurrentScreen('authentication');
    };
    const handleAuthenticated = (data) => {
        setUserData(data);
        if (userRole === 'police') {
            setCurrentScreen('policeDashboard');
        }
        else if (userRole === 'hospital') {
            setCurrentScreen('hospitalDashboard');
        }
        else {
            setCurrentScreen('touristDashboard');
        }
    };
    const navigateTo = (screen) => {
        setCurrentScreen(screen);
    };
    const handlePlaceSelect = (place) => {
        setSelectedPlace(place);
        setCurrentScreen('placeDetails');
    };
    const handleLogout = () => {
        setUserRole(null);
        setUserData(null);
        setHasWatch(false);
        setCurrentScreen('starting');
    };
    const handleBackToHome = () => {
        if (userRole === 'police') {
            setCurrentScreen('policeDashboard');
        }
        else if (userRole === 'hospital') {
            setCurrentScreen('hospitalDashboard');
        }
        else {
            setCurrentScreen('touristDashboard');
        }
    };
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {currentScreen === 'starting' && (<StartingPage
            onRoleSelect={() => setCurrentScreen('roleSelection')}
            onAdminAccess={() => setCurrentScreen('adminAuth')}
        />)}

        {currentScreen === 'roleSelection' && (<RoleSelection onRoleSelect={handleRoleSelect} onBack={() => setCurrentScreen('starting')} />)}

        {currentScreen === 'deviceSelection' && (<DeviceSelection onSelect={handleDeviceSelect} onBack={() => setCurrentScreen('roleSelection')} />)}

        {currentScreen === 'watchOrder' && (<WatchOrder onComplete={handleWatchOrdered} onBack={() => setCurrentScreen('deviceSelection')} />)}

        {currentScreen === 'watchActivation' && (<WatchActivation onActivated={handleWatchActivated} onBack={() => setCurrentScreen('deviceSelection')} />)}

        {currentScreen === 'authentication' && (
            ['police', 'hospital'].includes(userRole) ? (
                <OfficialAuthentication
                    userRole={userRole}
                    onAuthenticated={handleAuthenticated}
                    onBack={() => {
                        setUserRole(null);
                        setCurrentScreen('roleSelection');
                    }}
                />
            ) : (
                <Authentication
                    onAuthenticated={handleAuthenticated}
                    userRole={userRole}
                    onBack={() => setCurrentScreen('watchActivation')}
                />
            )
        )}

        {currentScreen === 'touristDashboard' && userData && (<TouristDashboard userData={userData} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'liveMap' && userData && (<LiveMap userData={userData} onBack={handleBackToHome} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'explorePlaces' && (<ExplorePlaces onPlaceSelect={handlePlaceSelect} onBack={handleBackToHome} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'placeDetails' && selectedPlace && (<PlaceDetails place={selectedPlace} onBack={() => setCurrentScreen('explorePlaces')} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'emergency' && userData && (<EmergencyPage userData={userData} onBack={handleBackToHome} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'watchStatus' && userData && (<WatchStatus userData={userData} onBack={handleBackToHome} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'gamification' && userData && (<GamificationPage userData={userData} onBack={handleBackToHome} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'profile' && userData && (<ProfilePage userData={userData} onBack={handleBackToHome} onNavigate={navigateTo} onLogout={handleLogout} />)}

        {currentScreen === 'policeDashboard' && (
            <PoliceDashboard
                userData={userData}
                onLogout={handleLogout}
            />
        )}

        {currentScreen === 'hospitalDashboard' && (
            <HospitalDashboard
                userData={userData}
                onLogout={handleLogout}
            />
        )}

        {currentScreen === 'adminAuth' && (
            <AdminAuthentication
                onAuthenticated={(data) => {
                    setUserData(data);
                    setCurrentScreen('admin');
                }}
                onBack={() => setCurrentScreen('starting')}
            />
        )}

        {currentScreen === 'admin' && (
            <AdminDashboard
                onLogout={handleLogout}
            />
        )}
    </div>);
}
export default App;
