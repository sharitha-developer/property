import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Root from '../layouts/Root';
import LoginPage from '../pages/LoginPage';
import Register from '../pages/Register';
import registerAction from '../routes/registerAction';


const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        id: 'root',
        children: [
            {
                path: 'login',
                element: React.createElement(LoginPage),

            }, {
                path: 'register',
                element: React.createElement(Register),
                action: registerAction
            }
        ]
    }


])



export default router;