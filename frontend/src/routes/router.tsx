import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Root from '../layouts/Root';
import LoginPage from '../pages/LoginPage';
import Register from '../pages/Register';
import registerAction from '../routes/registerAction';
import loginAction from '../routes/loginAction';
import { tokenLoader } from '../util/auth';
import { Logout as logoutAction } from '../pages/Logout';
import ErrorPage from '../pages/Error';


const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        errorElement: <ErrorPage />,
        id: 'root',
        loader: tokenLoader,
        children: [
            {
                path: 'login',
                element: React.createElement(LoginPage),
                action: loginAction

            }, {
                path: 'register',
                element: React.createElement(Register),
                action: registerAction
            }, {
                path: 'logout',
                action: logoutAction
            }
        ]
    }


])



export default router;