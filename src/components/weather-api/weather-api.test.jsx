import { WeatherAPI } from './weather-api';
import { test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

test('Title Test', ()=>{

     render(<WeatherAPI />);

     var title = screen.getByTestId('title');
     expect(title).toHaveTextContent(/Weather App/);

})
