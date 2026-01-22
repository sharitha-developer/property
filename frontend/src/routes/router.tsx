import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Root from '../layouts/Root';
import LoginPage from '../pages/LoginPage';
import Register from '../pages/Register';
import registerAction from '../routes/registerAction';
import loginAction from '../routes/loginAction';
import authLoader from '../util/auth';
import { logoutAction } from '../pages/Logout';
import ErrorPage from '../pages/Error';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import PropertiesPage from '../pages/PropertiesPage';


const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        errorElement: <ErrorPage />,
        id: 'root',
        loader: authLoader,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'login',
                element: React.createElement(LoginPage),
                action: loginAction,
                //loader: ifLogged

            }, {
                path: 'register',
                element: React.createElement(Register),
                action: registerAction
            }, {
                path: 'logout',
                action: logoutAction
            },
            {
                path: 'about',
                element: <AboutPage />,

            },
            {
                path: 'properties',
                element: <PropertiesPage />,

            },


        ]
    }


])



export default router;