// src/navigation/RootNavigator.tsx
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import ApplicationNavigator from './Application';
import AuthNavigator from './AuthNavigator';
import { AuthContext } from './AuthContext';

export default function RootNavigator() {
  const { userToken } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {userToken ? <ApplicationNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
