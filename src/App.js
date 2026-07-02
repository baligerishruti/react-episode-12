import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import Error from './components/Error';
import RestraurantMenu from './components/RestaurantMenu';
import UserContext from './utils/userContext';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';
import Cart from './components/Cart';
/**
 * Header
 *  - Logo
 *  - Nav Items
 * Body
 *  - Search Bar
 *  - RestaurantContainer
 *      - RestaurantCard
 * Footer
 *  - Copyright
 *  - Links
 *  - Address
 *  - Contact
 *  - Social Links 
 */

/**
 * Inline CSS can be used to style individual components 
 *  This is not recommended for large applications as it can lead to code that is hard to maintain and read.
*/




// Chunking
// Code Splitting
// Dynamic Bundling
// lazy loading
// On demand loading
// Dynamic Import

const About = lazy(() => import('./components/About'));
const Grocery = lazy(() => import('./components/Grocery'));

const AppLayout = () => {
    const [userName, setUserName] = useState();
    useEffect(() => {
        const data = {
            name: 'Shruti'
        };
        setUserName(data.name);
    },[]);
    return (
        <Provider store={appStore}>
            <UserContext.Provider value={{loggedInUser: userName, setUserName}}>
                <div className='app'>
                    <Header />
                    <Outlet />
                </div>
            </UserContext.Provider>
        </Provider>
    );
}

const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { path: "/", element: <Body /> },
            { path: "about", element: <About/>},
            { path: "contact", element: <Contact /> },
            { path: "restaurants/:id", element: <RestraurantMenu /> },
            {
                path: "grocery",
                element: (
                    <Suspense fallback={<h1>Loading Grocery...</h1>}>
                        <Grocery />
                    </Suspense>
                ),
            },
            {
                path: "/cart",
                element: (
                    <Suspense fallback={<h1>Loading Cart...</h1>}>
                        <Cart />
                    </Suspense>
                ),
            }
        ],
        errorElement: <Error />
    }
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);