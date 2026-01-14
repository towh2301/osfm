import { Component, useState, type ComponentType } from 'react'

import Button from '@mui/material/Button';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';
import { AppProvider } from '@toolpad/core/AppProvider';
import MainLayout from './components/layout/MainLayout';


function MyApp() {

  return (
     <AppProvider>
      <MainLayout>
      </MainLayout>
    </AppProvider>
  )
}

export default MyApp;



