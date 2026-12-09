

import { AuthProvider } from './AuthContext';
import AppRoutes from './AppRoutes';


const App = () => {
    return (
         <AuthProvider>
            <AppRoutes />
         </AuthProvider> 
    );
};

export default App;
