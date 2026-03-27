

import {AppRouter} from '@/router';

import {AppProviders } from "@/app/providers";

export function App (){
  return (
    <AppProviders>
      <AppRouter></AppRouter>
    </AppProviders>
  )
}