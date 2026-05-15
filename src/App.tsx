/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import AppLayout from './app/AppLayout';
import OnboardingScreen from './app/onboarding/OnboardingScreen';
import TripsScreen from './app/trips/TripsScreen';
import CreateTripFlow from './app/trips/CreateTripFlow';
import PackingListScreen from './app/trips/PackingListScreen';
import TemplatesScreen from './app/templates/TemplatesScreen';
import SettingsScreen from './app/settings/SettingsScreen';
import ProScreen from './app/pro/ProScreen';
import LoginScreen from './app/auth/LoginScreen';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <TripsScreen />,
      },
      {
        path: 'templates',
        element: <TemplatesScreen />,
      },
      {
        path: 'pro',
        element: <ProScreen />,
      },
      {
        path: 'settings',
        element: <SettingsScreen />,
      },
      {
        path: 'create',
        element: <CreateTripFlow />,
      },
      {
        path: 'trip/:id',
        element: <PackingListScreen />,
      },
    ],
  },
  {
    path: '/onboarding',
    element: <OnboardingScreen />,
  },
  {
    path: '/login',
    element: <LoginScreen />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

