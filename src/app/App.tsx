import React from 'react';
import { PhoneFrame } from './components/PhoneFrame';
import { CombinedScreen } from './components/CombinedScreen';

export default function App() {
  return (
    <PhoneFrame>
      <CombinedScreen />
    </PhoneFrame>
  );
}
